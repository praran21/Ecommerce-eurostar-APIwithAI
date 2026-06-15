const bcrypt = require('bcryptjs');

const users = [
  {
    id: 'u1',
    name: 'Alice',
    email: 'alice@example.com',
    password: bcrypt.hashSync('password1', 8)
  },
  {
    id: 'u2',
    name: 'Bob',
    email: 'bob@example.com',
    password: bcrypt.hashSync('password2', 8)
  },
  {
    id: 'u3',
    name: 'Carol',
    email: 'carol@example.com',
    password: bcrypt.hashSync('password3', 8)
  }
];

module.exports = users;
