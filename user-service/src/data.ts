export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export const users: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    createdAt: '2023-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    createdAt: '2023-02-20T14:45:00Z'
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    createdAt: '2023-03-10T09:15:00Z'
  }
];
