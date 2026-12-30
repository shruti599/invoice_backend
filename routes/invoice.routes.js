const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoice.controller');

/**
 * @swagger
 * /api/invoices:
 *   get:
 *     summary: Get all invoices
 */
router.get('/', invoiceController.getInvoices);

/**
 * @swagger
 * /api/invoices:
 *   post:
 *     summary: Create a new invoice
 */
router.post('/', invoiceController.createInvoice);

/**
 * @swagger
 * /api/invoices/{invoiceId}:
 *   get:
 *     summary: Get invoice by ID
 */

router.get('/:invoiceId', invoiceController.getInvoiceById);

module.exports = router;
