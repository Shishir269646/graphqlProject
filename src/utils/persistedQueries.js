// Minimal in-memory persisted query store with APQ flow
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');

class PersistedQueryStore {
    constructor() {
        this.store = new Map(); // hash -> query
    }
    save(query) {
        const hash = crypto.createHash('sha256').update(query).digest('hex');
        this.store.set(hash, query);
        return hash;
    }
    get(hash) {
        return this.store.get(hash);
    }
}

const persistedStore = new PersistedQueryStore();
module.exports = { persistedStore };
