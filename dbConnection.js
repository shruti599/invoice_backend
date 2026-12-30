const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const { Pool } = require('pg');

const requiredEnv = (name) => {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
};

const port = Number(requiredEnv('DB_PORT'));
if (!Number.isInteger(port) || port <= 0) {
    throw new Error('DB_PORT must be a positive integer');
}

const pool = new Pool({
    host: requiredEnv('DB_HOST'),
    port,
    user: requiredEnv('DB_USER'),
    password: requiredEnv('DB_PASSWORD'),
    database: requiredEnv('DB_NAME'),
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

// Initialize DB (create tables + seed data)
const initDB = async () => {
    try {
        // Create tables
        await pool.query(`
      CREATE TABLE IF NOT EXISTS Invoices (
        InvoiceID INT PRIMARY KEY,
        CustomerName VARCHAR(100)
      );
    `);

        await pool.query(`
      CREATE TABLE IF NOT EXISTS InvoiceItems (
        ItemID INT PRIMARY KEY,
        InvoiceID INT,
        Name VARCHAR(100),
        Price DECIMAL(10,2),
        CONSTRAINT fk_invoice
          FOREIGN KEY (InvoiceID)
          REFERENCES Invoices(InvoiceID)
          ON DELETE CASCADE
      );
    `);

        // Insert default invoices (only if not exists)
        await pool.query(`
      INSERT INTO Invoices (InvoiceID, CustomerName)
      VALUES
        (1, 'John Doe'),
        (2, 'Jane Smith')
      ON CONFLICT (InvoiceID) DO NOTHING;
    `);

        // Insert default invoice items
        await pool.query(`
      INSERT INTO InvoiceItems (ItemID, InvoiceID, Name, Price)
      VALUES
        (1, 1, 'Widget A', 19.99),
        (2, 2, 'Widget B', 25.00)
      ON CONFLICT (ItemID) DO NOTHING;
    `);

        console.log('Tables initializion done & default records inserted');
    } catch (err) {
        console.error('Error initializing DB:', err);
    }
};

// Test connection + init
pool.connect(async (err, client, release) => {
    if (err) {
        console.error('PostgreSQL connection failed:', err);
    } else {
        console.log('PostgreSQL connected');
        release();
        await initDB();
    }
});

// Helper
pool.queryAsync = (text, params) => pool.query(text, params);

module.exports = pool;
