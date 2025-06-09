export interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: string;
  published: boolean;
}

export const posts: Post[] = [
  {
    id: '1',
    title: 'Introduction to GraphQL Federation',
    content: 'GraphQL Federation allows you to create a unified API from multiple GraphQL services...',
    authorId: '1',
    createdAt: '2023-04-01T08:00:00Z',
    published: true
  },
  {
    id: '2',
    title: 'Building Microservices with Apollo',
    content: 'Apollo provides excellent tools for building and managing microservices architecture...',
    authorId: '2',
    createdAt: '2023-04-05T12:30:00Z',
    published: true
  },
  {
    id: '3',
    title: 'TypeScript Best Practices',
    content: 'Here are some best practices when working with TypeScript in large applications...',
    authorId: '1',
    createdAt: '2023-04-10T15:45:00Z',
    published: false
  },
  {
    id: '4',
    title: 'Getting Started with Go and gqlgen',
    content: 'gqlgen is a library for building GraphQL servers in Go with type safety...',
    authorId: '3',
    createdAt: '2023-04-15T10:20:00Z',
    published: true
  }
];
