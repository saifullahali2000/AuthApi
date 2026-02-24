import { requireAuth } from '../../utils/auth.js';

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
    // AUTHENTICATION: Check if user is logged in
    const authResult = requireAuth(req);

    if (!authResult.authenticated) {
      return res.status(401).json({
        success: false,
        message: authResult.error
      });
    }

    // User is authenticated - return their profile
    return res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully',
      data: {
        user: authResult.user
      }
    });

  } catch (error) {
    console.error('Profile error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}
