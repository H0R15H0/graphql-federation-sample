import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  extend type Query {
    users: [User!]!
    user(id: ID!): User
  }

  type User @key(fields: "id") {
    id: ID!
    name: String!
    email: String!
    createdAt: String!
  }
`;
