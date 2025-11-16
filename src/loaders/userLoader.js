const DataLoader = require('dataloader');

function createUserLoader({ User }) {
    return new DataLoader(async (ids) => {
        // ids: array of string ObjectIds (as strings)
        const users = await User.find({ _id: { $in: ids } }).lean();
        const map = new Map(users.map(u => [String(u._id), u]));
        return ids.map(id => map.get(String(id)) || null);
    }, { cache: true });
}

module.exports = { createUserLoader };