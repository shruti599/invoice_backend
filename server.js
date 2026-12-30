const express = require('express');
const swaggerUi = require('swagger-ui-express');
const invoiceRoutes = require('./routes/invoice.routes');
const swaggerSpec = require('../invoice_backend/swagger/swaggeer');
const cors = require('cors');
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
// Routes
app.use('/api/invoices', invoiceRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/testConnection', (req, res) => {
    res.send('Server calling');
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
