const { Client } = require('pg');
require('dotenv').config();

async function initDB() {
  // First, connect to the default 'postgres' database to create 'certigen'
  const defaultClient = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: 'root',
    port: 5432,
  });

  try {
    await defaultClient.connect();
    console.log("Connected to default postgres database.");
    
    // Check if certigen database exists
    const res = await defaultClient.query("SELECT 1 FROM pg_database WHERE datname = 'certigen'");
    if (res.rowCount === 0) {
      console.log("Creating certigen database...");
      await defaultClient.query('CREATE DATABASE certigen');
      console.log("Database certigen created.");
    } else {
      console.log("Database certigen already exists.");
    }
  } catch (err) {
    console.error("Error creating database:", err);
  } finally {
    await defaultClient.end();
  }

  // Now, connect to the newly created 'certigen' database to create tables
  const certClient = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'certigen',
    password: 'root',
    port: 5432,
  });

  try {
    await certClient.connect();
    console.log("Connected to certigen database.");

    // Create employees table
    await certClient.query(`
      CREATE TABLE IF NOT EXISTS employees (
        id VARCHAR(50) PRIMARY KEY,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        role_or_course VARCHAR(150),
        start_date DATE,
        end_date DATE
      );
    `);
    console.log("Checked/created employees table.");

    // Create certificates table
    await certClient.query(`
      CREATE TABLE IF NOT EXISTS certificates (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        employee_id VARCHAR(50) REFERENCES employees(id),
        template_name VARCHAR(100),
        pdf_link VARCHAR(255),
        generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Checked/created certificates table.");

    // Insert dummy data for employees
    await certClient.query(`
      INSERT INTO employees (id, first_name, last_name, role_or_course, start_date, end_date)
      VALUES 
        ('EMP001', 'Alice', 'Smith', 'Software Engineer', '2022-01-10', NULL),
        ('EMP002', 'Bob', 'Jones', 'UI/UX Designer', '2023-03-15', NULL),
        ('INT001', 'Charlie', 'Brown', 'Summer Intern', '2023-06-01', '2023-08-31')
      ON CONFLICT (id) DO NOTHING;
    `);
    console.log("Inserted dummy data into employees table.");

  } catch (err) {
    console.error("Error setting up tables:", err);
  } finally {
    await certClient.end();
  }
}

initDB();
