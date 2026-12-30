const swaggerJsdoc = require('swagger-jsdoc');

const apiBaseUrl = process.env.API_BASE_URL;
if (!apiBaseUrl) {
  throw new Error('Missing required environment variable: API_BASE_URL');
}

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Invoice API',
      version: '1.0.0',
      description: 'Simple Invoice Management API',
    },
    servers: [
      {
        url: apiBaseUrl,
      },
    ],
  },
  apis: ['./routes/*.js'],
};

module.exports = swaggerJsdoc(options);
