const Post = require('../models/Post');

// Cursor pagination: cursor is base64(createdAt + "::" + _id)
function encodeCursor(doc) {
    return Buffer.from(`${doc.createdAt.toISOString()}::${doc._id}`).toString('base64');
}

function decodeCursor(cursor) {
    const s = Buffer.from(cursor, 'base64').toString('utf8');
    const [iso, id] = s.split('::');
    return { createdAt: new Date(iso), id };
}

async function createPost(data) {
    const p = new Post(data);
    await p.save();
    return p.toObject();
}

async function getPosts({ first = 10, after }) {
    const limit = Math.min(first, 50);
    const query = {};
    if (after) {
        const { createdAt, id } = decodeCursor(after);
        // fetch entries older than cursor (descending)
        query.$or = [
            { createdAt: { $lt: createdAt } },
            { $and: [{ createdAt }, { _id: { $lt: id } }] }
        ];
    }
    const docs = await Post.find(query).sort({ createdAt: -1, _id: -1 }).limit(limit + 1).lean();
    const hasNextPage = docs.length > limit;
    const edges = docs.slice(0, limit).map(d => ({ cursor: encodeCursor(d), node: d }));
    const endCursor = edges.length ? edges[edges.length - 1].cursor : null;
    return { edges, pageInfo: { hasNextPage, endCursor } };
}

module.exports = { createPost, getPosts };