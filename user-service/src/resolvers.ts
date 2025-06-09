import { users } from './data';

export const resolvers = {
  Query: {
    users: () => users,
    user: (_: any, { id }: { id: string }) => users.find(user => user.id === id)
  },
  User: {
    __resolveReference: (reference: { id: string }) => {
      return users.find(user => user.id === reference.id);
    }
  }
};
