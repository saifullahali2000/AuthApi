import jwt from 'jsonwebtoken';

// Secret key for JWT - In production, use environment variable
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Token blacklist (in-memory - resets on deployment)
// In production, use Redis or database
export const tokenBlacklist = new Set();

/**
 * Generate JWT token
 */
export function generateToken(user) {
  const payload = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: '24h' // Token expires in 24 hours
  });
}

/**
 * Verify JWT token
 */
export function verifyToken(token) {
  try {
    // Check if token is blacklisted
    if (tokenBlacklist.has(token)) {
      return { valid: false, error: 'Token has been revoked' };
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    return { valid: true, user: decoded };
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return { valid: false, error: 'Token has expired' };
    }
    if (error.name === 'JsonWebTokenError') {
      return { valid: false, error: 'Invalid token' };
    }
    return { valid: false, error: 'Token verification failed' };
  }
}

/**
 * Blacklist a token (for logout)
 */
export function blacklistToken(token) {
  tokenBlacklist.add(token);
}

/**
 * Extract token from Authorization header
 */
export function extractToken(req) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  
  if (!authHeader) {
    return null;
  }

  // Check for Bearer token
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  return authHeader;
}

/**
 * Middleware: Verify authentication
 */
export function requireAuth(req) {
  const token = extractToken(req);
  
  if (!token) {
    return { authenticated: false, error: 'No token provided' };
  }

  const verification = verifyToken(token);
  
  if (!verification.valid) {
    return { authenticated: false, error: verification.error };
  }

  return { authenticated: true, user: verification.user };
}

/**
 * Middleware: Verify authorization (role-based)
 */
export function requireRole(req, allowedRoles = []) {
  const authResult = requireAuth(req);
  
  if (!authResult.authenticated) {
    return { authorized: false, error: authResult.error };
  }

  const userRole = authResult.user.role;
  
  if (!allowedRoles.includes(userRole)) {
    return { 
      authorized: false, 
      error: `Access denied. Required role: ${allowedRoles.join(' or ')}` 
    };
  }

  return { authorized: true, user: authResult.user };
}
