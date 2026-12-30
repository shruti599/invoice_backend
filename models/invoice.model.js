const con = require('../dbConnection');

exports.getAll = async () => {
    const result = await con.query('SELECT * FROM invoices');
    return result.rows;
};

exports.create = async (data) => {
    const { InvoiceID, CustomerName } = data;
    await con.query(
        'INSERT INTO Invoices (InvoiceID, CustomerName) VALUES (?, ?)',
        [InvoiceID, CustomerName]
    );
};

exports.getInvoiceById = async (invoiceId) => {
    const query = `
      SELECT 
        i.InvoiceID,
        i.CustomerName,
        ii.ItemID,
        ii.Name AS ItemName,
        ii.Price
      FROM Invoices i
      LEFT JOIN InvoiceItems ii
        ON i.InvoiceID = ii.InvoiceID
      WHERE i.InvoiceID = $1;
    `;

    const { rows } = await con.query(query, [invoiceId]);

    if (rows.length === 0) return null;

    return {
        invoiceId: rows[0].invoiceid,
        customerName: rows[0].customername,
        items: rows
            .filter(r => r.itemid !== null)
            .map(r => ({
                itemId: r.itemid,
                name: r.itemname,
                price: r.price
            }))
    };
};
