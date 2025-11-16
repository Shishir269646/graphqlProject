// Simple EventEmitter-based PubSub for development.
const EventEmitter = require('events');
const PUBSUB = new EventEmitter();

// In production replace with Redis / Kafka-backed pubsub
module.exports = {
    PUBSUB,
    TOPICS: { POST_CREATED: 'POST_CREATED' }
};