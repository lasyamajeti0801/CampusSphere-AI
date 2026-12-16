import { createHash, randomBytes } from 'node:crypto';
import { AuthRepository } from './auth.repo.mjs';
import { hashPassword, verifyPassword, signToken } from '../../http/authMiddleware.mjs';
import { BadRequestError, ConflictError, UnauthorizedError } from '../../http/errors.mjs';

function hashToken(raw) {
  return createHash('sha256').update(raw).digest('hex');
}

export class AuthService {
  constructor(db, config) {
    this.repo = new AuthRepository(db);
    this.config = config;
  }

  register({ email, password, fullName, role = 'student' }) {
    if (!email || !String(email).includes('@')) {
      throw new BadRequestError('Valid institutional email is required');
    }
    if (!password || String(password).length < 8) {
      throw new BadRequestError('Password must be at least 8 characters');
    }
    if (!fullName || String(fullName).trim().length < 2) {
      throw new BadRequestError('Full name is required');
    }

    const existing = this.repo.findUserAuthByEmail(email);
    if (existing) {
      throw new ConflictError('An account with this email already exists');
    }

    const user = this.repo.createUser({
      email,
      passwordHash: hashPassword(password),
      fullName,
      role,
    });
    return { user };
  }

  login({ email, password, userAgent = null, ipAddress = null }) {
    if (!email || !password) {
      throw new BadRequestError('Email and password are required');
    }
    const authUser = this.repo.findUserAuthByEmail(email);
    if (!authUser || !verifyPassword(password, authUser.password_hash)) {
      throw new UnauthorizedError('Invalid email or password');
    }
    if (authUser.status !== 'active') {
      throw new UnauthorizedError(`Account is ${authUser.status}`);
    }

    this.repo.touchLastLogin(authUser.id);
    const accessToken = signToken(
      { sub: authUser.id, email: authUser.email, role: authUser.role, fullName: authUser.full_name },
      this.config.tokenSecret,
      3600,
    );

    const refreshToken = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 7 * 86400 * 1000).toISOString().slice(0, 19).replace('T', ' ');
    this.repo.createSession({
      userId: authUser.id,
      refreshTokenHash: hashToken(refreshToken),
      userAgent,
      ipAddress,
      expiresAt,
    });

    const user = this.repo.findUserById(authUser.id);
    return { accessToken, refreshToken, user };
  }

  refresh({ refreshToken }) {
    if (!refreshToken) {
      throw new BadRequestError('refreshToken is required');
    }
    const session = this.repo.findActiveSession(hashToken(refreshToken));
    if (!session) {
      throw new UnauthorizedError('Invalid or expired refresh token');
    }
    const user = this.repo.findUserById(session.user_id);
    if (!user || user.status !== 'active') {
      throw new UnauthorizedError('User account unavailable');
    }
    const accessToken = signToken(
      { sub: user.id, email: user.email, role: user.role, fullName: user.full_name },
      this.config.tokenSecret,
      3600,
    );
    return { accessToken, user };
  }

  logout({ refreshToken }) {
    if (!refreshToken) {
      throw new BadRequestError('refreshToken is required');
    }
    const revoked = this.repo.revokeSession(hashToken(refreshToken));
    return { revoked };
  }

  getProfile(userId) {
    return this.repo.findUserById(userId);
  }

  listUsers(filters) {
    return this.repo.listUsers(filters);
  }
}
