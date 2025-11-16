const { GraphQLScalarType, Kind } = require('graphql');
const { createPost, getPosts } = require('../controllers/postController');
const { findById, createUser } = require('../controllers/userController');
const { PUBSUB, TOPICS } = require('../pubsub');

const DateTime = new GraphQLScalarType({
    name: 'DateTime',
    description: 'DateTime scalar',
    serialize(value) { return value.toISOString(); },
    parseValue(value) { return new Date(value); },
    parseLiteral(ast) { if (ast.kind === Kind.STRING) return new Date(ast.value); return null; }
});

const resolvers = {
    DateTime,
    Query: {
        posts: async (_, { first, after }, { loaders }) => {
            // uses controller's pagination which returns nodes with authorId
            return await getPosts({ first, after });
        },
        user: async (_, { id }) => {
            return findById(id);
        }
    },
    Mutation: {
        createPost: async (_, { input }, { pubsub }) => {
            try {
                const post = await createPost(input);
                // publish to subscriptions
                pubsub.emit(TOPICS.POST_CREATED, { postCreated: post });
                return { post, errors: [] };
            } catch (err) {
                return { post: null, errors: [err.message] };
            }
        },
        createUser: async (_, { input }) => {
            try {
                const user = await createUser(input);
                return { user, errors: [] };
            } catch (err) {
                return { user: null, errors: [err.message] };
            }
        }
    },
    Subscription: {
        postCreated: {
            subscribe: (parent, args, { pubsub }) => {
                const ee = pubsub;
                const iterator = (async function* () {
                    // very simple implementation: listen and yield events
                    const queue = [];
                    const handler = (payload) => queue.push(payload);
                    ee.on(TOPICS.POST_CREATED, handler);
                    try {
                        while (true) {
                            if (queue.length) yield queue.shift();
                            else await new Promise(res => setTimeout(res, 50));
                        }
                    } finally {
                        ee.off(TOPICS.POST_CREATED, handler);
                    }
                })();
                return iterator;
            }
        }
    },
    Post: {
        author: async (post, _, { loaders }) => {
            return loaders.user.load(String(post.authorId));
        }
    },
    User: {
        id: (user) => user._id || user.id,
    }
};

module.exports = resolvers;