# GraphQL MVC + Mongoose — Sample Project(MVC style)

    /*
    Project: graphql-mvc-mongoose
    Stack: Node.js (Express), Apollo Server (schema-first), Mongoose, DataLoader, graphql-ws subscriptions (in-memory PubSub), persisted queries & APQ (in-memory with Redis option), query depth & complexity guards, cursor pagination, basic security middleware.
    
    This single file contains the repository layout and all source files. Use the delimited file blocks to extract files into your project.
    
    Instructions:
    1. Create a new folder and copy each file block into the corresponding file path.
    2. `npm install` (see package.json dependencies below).
    3. Create `.env` based on .env.example.
    4. `npm run dev` to start (uses nodemon).
    
    Note: For production you should replace in-memory pubsub/persisted store with Redis/Kafka and secure secrets.
    */

    === FILE: package.json ===
    
        === FILE: .env.example ===
# Example env


    === FILE: README.md ===

=== FILE: EXAMPLES.md ===

=== FILE: src / config / db.js ===


=== FILE: src / models / User.js ===

=== FILE: src / models / Post.js ===

=== FILE: src / loaders / userLoader.js ===


=== FILE: src / pubsub / index.js ===


=== FILE: src / utils / persistedQueries.js ===

=== FILE: src / middleware / security.js ===

=== FILE: src / controllers / userController.js ===

=== FILE: src / controllers / postController.js ===


=== FILE: src / graphql / schema.graphql ===

=== FILE: src / graphql / resolvers.js ===


=== FILE: src / utils / apqMiddleware.js ===


=== FILE: src / server.js ===
    
=== FILE: notes.md ===



# End of project file bundle
