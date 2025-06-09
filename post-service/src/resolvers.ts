import { posts } from './data';

export const resolvers = {
  Query: {
    posts: () => posts.filter(post => post.published),
    post: (_: any, { id }: { id: string }) => posts.find(post => post.id === id),
    postsByAuthor: (_: any, { authorId }: { authorId: string }) => 
      posts.filter(post => post.authorId === authorId)
  },
  Post: {
    __resolveReference: (reference: { id: string }) => {
      return posts.find(post => post.id === reference.id);
    },
    author: (post: { authorId: string }) => {
      return { __typename: 'User', id: post.authorId };
    }
  },
  User: {
    posts: (user: { id: string }) => {
      return posts.filter(post => post.authorId === user.id);
    }
  }
};
