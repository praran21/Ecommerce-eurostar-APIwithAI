# Ecommerce Express API

Description
- Simple in-memory Express REST API for an e-commerce checkout flow with JWT authentication.

Installation
1. Ensure Node.js (16+) is installed.
2. Install dependencies:

```bash
npm install
```

How to Run

```bash
npm start
# Server listens on port 3000 by default
```

Rules
- Checkout accepts only `cash` or `card`.
- Paying with `cash` gives a 10% discount.
- Only authenticated users can perform checkout.

Existent Data
- Users (3):
  - alice@example.com (password: password1)
  - bob@example.com (password: password2)
  - carol@example.com (password: password3)
- Products (3):
  - p1: T-shirt — $20.00
  - p2: Mug — $8.50
  - p3: Sticker Pack — $3.00

How to Use the Rest API

- Healthcheck:

  ```bash
  curl http://localhost:3000/api/healthcheck
  ```

- Register:

  ```bash
  curl -X POST http://localhost:3000/api/register -H "Content-Type: application/json" -d '{"name":"Dan","email":"dan@example.com","password":"secret"}'
  ```

- Login (get JWT):

  ```bash
  curl -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email":"alice@example.com","password":"password1"}'
  ```

- Checkout (authenticated):

  ```bash
  TOKEN=$(curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email":"alice@example.com","password":"password1"}' | jq -r .token)

  curl -X POST http://localhost:3000/api/checkout \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $TOKEN" \
    -d '{"paymentMethod":"cash","items":[{"productId":"p1","quantity":2},{"productId":"p2","quantity":1}]}'
  ```

Notes
- Data is stored in memory; restarting the server resets users/products to the initial set.
# Ecommerce-eurostar-APIwithAI