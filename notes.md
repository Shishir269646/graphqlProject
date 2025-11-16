# Notes & Next steps(production recommendations)

- Replace in -memory PubSub with Redis / Kafka for scaling subscriptions across instances.
- Replace persisted query in -memory store with Redis for distributed APQ.
- Add authentication middleware to set`context.user`(JWT verify) and add authorization directives or GraphQL Shield.
- Integrate`graphql-query-complexity` for operation cost analysis and enforce thresholds.
- Add OpenTelemetry / distributed tracing(Jaeger) for cross - service tracing.
- Use CDN + GET + persisted queries to cache responses at edge.