const { Client } = require('pg');

async function seedData() {
  const client = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'certigen',
    password: 'root',
    port: 5432,
  });

  try {
    await client.connect();
    console.log("Connected to certigen database. Administering seeds...");

    const query = `
      INSERT INTO employees (id, first_name, last_name, role_or_course, start_date, end_date)
      VALUES 
        ('ET-2024-00892', 'Alexander', 'Thorne', 'Senior Technical Editor', '2021-01-15', NULL),
        ('EMP-9932', 'Sarah', 'Connor', 'Lead Security Engineer', '2019-04-10', NULL),
        ('EMP-1045', 'David', 'Wallace', 'Chief Financial Officer', '2015-08-22', NULL),
        ('INT-2024-SUM-01', 'Mia', 'Thermopolis', 'Data Science Intern', '2024-05-01', '2024-08-15'),
        ('INT-2024-SUM-02', 'Peter', 'Parker', 'Photography Intern', '2024-06-01', '2024-08-30'),
        ('EMP-6651', 'Diana', 'Prince', 'Public Relations Manager', '2020-11-05', NULL)
      ON CONFLICT (id) DO UPDATE SET 
        first_name = EXCLUDED.first_name,
        last_name = EXCLUDED.last_name,
        role_or_course = EXCLUDED.role_or_course;
    `;

    await client.query(query);
    console.log("Successfully seeded 6 new employee/intern records for testing!");

  } catch (err) {
    console.error("Error inserting seed data:", err);
  } finally {
    await client.end();
  }
}

seedData();
