const express = require('express');
const path = require('path');
const YAML = require('yamljs');
const swaggerUi = require('swagger-ui-express');

const router = express.Router();

const specPath = path.join(__dirname, '../../swagger.yaml');
let swaggerDocument;
try {
  swaggerDocument = YAML.load(specPath);
} catch (err) {
  swaggerDocument = null;
}

router.get('/swagger.yaml', (req, res) => {
  res.sendFile(specPath);
});

if (swaggerDocument) {
  router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} else {
  router.get('/docs', (req, res) => res.status(500).send('Swagger spec not available'));
}

module.exports = router;
