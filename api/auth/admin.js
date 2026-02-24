import { requireRole } from '../../utils/auth.js';
import { users } from '../_data.js';

export default function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow GET
  if (req.method !== 'GET') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed. Use GET.'
    });
  }

  try {
    // AUTHORIZATION: Check if user has admin role
    const authResult = requireRole(req, ['admin']);

    if (!authResult.authorized) {
      return res.status(403).json({
        success: false,
        message: authResult.error
      });
    }

    // User is authorized as admin - return all users
    const allUsers = users.map(u => ({
      id: u.id,
      email: u.email,
      name: u.name,
      role: u.role,
      createdAt: u.createdAt
    }));

    return res.status(200).json({
      success: true,
      message: 'Admin access granted',
      data: {
        users: allUsers,
        totalUsers: allUsers.length
      }
    });

  } catch (error) {
    console.error('Admin error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}
