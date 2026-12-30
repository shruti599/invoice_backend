const Invoice = require('../models/invoice.model');

exports.getInvoices = async (req, res, next) => {
    try {
        const invoices = await Invoice.getAll();
        res.json(invoices);
    } catch (err) {
        next(err);
    }
};

exports.createInvoice = async (req, res, next) => {
    try {
        const { InvoiceID, CustomerName } = req.body;
        if (!InvoiceID || !CustomerName) {
            return res.status(400).json({ message: 'Missing fields' });
        }

        await Invoice.create({ InvoiceID, CustomerName });
        res.status(201).json({ message: 'Invoice created' });
    } catch (err) {
        next(err);
    }
};

exports.getInvoiceById = async (req, res, next) => {
    try {
        const { invoiceId } = req.params;

        if (!invoiceId) {
            return res.status(400).json({ message: 'Invoice ID is required' });
        }

        const invoice = await Invoice.getInvoiceById(invoiceId);

        if (!invoice) {
            return res.status(404).json({ message: 'Invoice not found' });
        }

        res.status(200).json(invoice);
    } catch (err) {
        next(err);
    }
};