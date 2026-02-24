// Mock user database
// Passwords are hashed using bcryptjs

// Password: admin123
const adminHash = '$2a$10$qVDGoNZTApYwa7HKh/D3a.O924.jCcP1P4qJGh1jDEOzMLeD1grBq';

// Password: user123
const userHash = '$2a$10$nX1NcL41QPUUxbX0Xt.LUeKs8sZKKOBtarTIDcj6XpNBOb2Hkngri';

export const users = [
  {
    id: 1,
    email: 'admin@example.com',
    password: adminHash,
    name: 'Admin User',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    email: 'user@example.com',
    password: userHash,
    name: 'Regular User',
    role: 'user',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    email: 'john@example.com',
    password: userHash,
    name: 'John Doe',
    role: 'user',
    createdAt: '2024-01-02T00:00:00Z'
  }
];
