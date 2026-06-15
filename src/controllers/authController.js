const authService = require('../services/authService');

function register(req, res) {
  try {
    const user = authService.register(req.body);
    res.status(201).json({ user });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

function login(req, res) {
  try {
    const token = authService.login(req.body);
    res.json(token);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
}

module.exports = { register, login };
