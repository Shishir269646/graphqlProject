# Quick example queries

## Cursor pagination(posts)
query GetPosts($first: Int, $after: String) {
    posts(first: $first, after: $after) {
    edges { cursor node { id title createdAt } }
    pageInfo { hasNextPage endCursor }
    }
}

## Create post mutation
mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) {
    post { id title body author { id name } }
        errors
    }
}

## Subscription(listen to new posts)
subscription OnPostCreated {
  postCreated { id title body createdAt }
}
