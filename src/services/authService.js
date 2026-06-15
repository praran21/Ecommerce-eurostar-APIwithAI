const users = require('../models/users');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'change-me-secret';

function findUserByEmail(email) {
  return users.find(u => u.email === email);
}

function register({ name, email, password }) {
  if (findUserByEmail(email)) {
    const err = new Error('Email already registered');
    err.status = 400;
    throw err;
  }
  const id = `u${Date.now()}`;
  const hashed = bcrypt.hashSync(password, 8);
  const user = { id, name, email, password: hashed };
  users.push(user);
  return { id, name, email };
}

function login({ email, password }) {
  const user = findUserByEmail(email);
  if (!user) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }
  const ok = bcrypt.compareSync(password, user.password);
  if (!ok) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }
  const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
  return { token };
}

function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

module.exports = { register, login, verifyToken };
