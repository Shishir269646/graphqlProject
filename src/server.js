require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const http = require('http');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const { ApolloServerPluginDrainHttpServer } = require('@apollo/server/plugin/drainHttpServer');
const { makeExecutableSchema } = require('@graphql-tools/schema');
const { useServer } = require('graphql-ws/lib/use/ws');
const { WebSocketServer } = require('ws');
const bodyParser = require('body-parser');
const cors = require('cors');
const depthLimit = require('graphql-depth-limit');

const { connectDB } = require('./config/db');
const User = require('./models/User');
const Post = require('./models/Post');
const { createUserLoader } = require('./loaders/userLoader');
const resolvers = require('./graphql/resolvers');
const typeDefs = fs.readFileSync(path.join(__dirname, 'graphql', 'schema.graphql'), 'utf8');
const { PUBSUB } = require('./pubsub');
const { createRateLimiter } = require('./middleware/security');
const { apqHandler } = require('./utils/apqMiddleware');

const PORT = process.env.PORT || 4000;

async function start() {
    await connectDB();
    const app = express();
    const httpServer = http.createServer(app);

    // Schema
    const schema = makeExecutableSchema({ typeDefs, resolvers });

    // WebSocket server
    const wsServer = new WebSocketServer({
        server: httpServer,
        path: '/graphql',
    });
    const serverCleanup = useServer({ schema }, wsServer);

    // Apollo server
    const apolloServer = new ApolloServer({
        schema,
        validationRules: [depthLimit(10)],
        plugins: [
            // Proper shutdown for the HTTP server.
            ApolloServerPluginDrainHttpServer({ httpServer }),

            // Proper shutdown for the WebSocket server.
            {
                async serverWillStart() {
                    return {
                        async drainServer() {
                            await serverCleanup.dispose();
                        },
                    };
                },
            },
        ],
    });

    await apolloServer.start();

    app.use(
        '/graphql',
        cors(),
        bodyParser.json({ limit: '1mb' }),
        createRateLimiter(),
        // APQ middleware
        apqHandler,
        expressMiddleware(apolloServer, {
            context: async ({ req }) => ({
                loaders: { user: createUserLoader({ User }) },
                pubsub: PUBSUB,
                models: { User, Post },
                // user auth could be injected here from req headers
            }),
        }),
    );

    httpServer.listen(PORT, () => {
        console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
        console.log(`🚀 Subscriptions ready at ws://localhost:${PORT}/graphql`);
    });
}

start().catch(err => { console.error(err); process.exit(1); });
