const { ApolloGateway } = require('@apollo/gateway');
const { ApolloServer } = require('apollo-server-express');
const express = require('express');

async function startServer() {
  const gateway = new ApolloGateway({
    serviceList: [
      { name: 'user-service', url: 'http://localhost:4001/graphql' },
      { name: 'post-service', url: 'http://localhost:4002/graphql' },
      { name: 'mutation-service', url: 'http://localhost:4003/graphql' },
    ],
    buildService({ url }) {
      return new (require('@apollo/gateway')).RemoteGraphQLDataSource({ url });
    },
  });

  const server = new ApolloServer({ gateway });

  const app = express();
  await server.start();
  server.applyMiddleware({ app });

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`🚀 Gateway server ready at http://localhost:${PORT}${server.graphqlPath}`);
  });
}

startServer().catch(error => {
  console.error('Error starting server:', error);
});
