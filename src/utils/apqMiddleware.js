// Middleware to implement APQ (Automatic Persisted Queries) and persisted queries store.
const { persistedStore } = require('../utils/persistedQueries');

async function apqHandler(req, res, next) {
    try {
        // Apollo sends body { query, variables, operationName } or extensions for APQ
        const body = req.body || {};
        const extensions = body.extensions || {};
        const persisted = extensions.persistedQuery;
        if (persisted && persisted.sha256Hash) {
            const hash = persisted.sha256Hash;
            const saved = persistedStore.get(hash);
            if (saved) {
                // replace body.query so Apollo will execute it
                req.body.query = saved;
                return next();
            }
            // if client didn't send query, respond with persistedQueryNotFound hint
            if (!body.query) {
                return res.status(200).json({ errors: [{ message: 'PersistedQueryNotFound' }] });
            }
            // save query for next time
            const savedHash = persistedStore.save(body.query);
            if (savedHash !== hash) {
                // unlikely: mismatch
                console.warn('APQ: hash mismatch');
            }
        }
        // fallback: if client sends full query we can optionally store it
        if (body.query && (!persisted || !persisted.sha256Hash)) {
            // store and ignore
            persistedStore.save(body.query);
        }
        next();
    } catch (err) { next(); }
}

module.exports = { apqHandler };