// Netlify Function: book-appointment
// POST /api/book-appointment -> mapped to /.netlify/functions/book-appointment
// Accepts booking payload and stores in Postgres when `NETLIFY_DATABASE_URL` is provided.

const { Client } = require('pg');

exports.handler = async function (event, context) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { Allow: 'POST' },
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    const data = JSON.parse(event.body || '{}');

    if (!data.name || !data.email || !data.date) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields (name, email, date)' }),
      };
    }

    const appointment = {
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      date: data.date,
      problem: data.problem || null,
      created_at: new Date().toISOString(),
    };

    const databaseUrl = process.env.NETLIFY_DATABASE_URL || process.env.DATABASE_URL || null;

    if (databaseUrl) {
      const client = new Client({ connectionString: databaseUrl, ssl: { rejectUnauthorized: false } });
      await client.connect();

      // Create table if it doesn't exist (id serial primary key)
      await client.query(
        `CREATE TABLE IF NOT EXISTS appointments (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT,
          date TEXT NOT NULL,
          problem TEXT,
          created_at TIMESTAMP NOT NULL
        )`
      );

      const insertQuery = `INSERT INTO appointments (name, email, phone, date, problem, created_at)
        VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`;

      const res = await client.query(insertQuery, [
        appointment.name,
        appointment.email,
        appointment.phone,
        appointment.date,
        appointment.problem,
        appointment.created_at,
      ]);

      const saved = { ...appointment, id: res.rows[0].id };

      await client.end();

      return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Appointment saved', appointment: saved }),
      };
    }

    // Fallback: no database configured — return appointment object as a placeholder
    const fallback = { ...appointment, id: Date.now().toString() };
    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Appointment received (no DB configured)', appointment: fallback }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Server error', details: err.message }),
    };
  }
};
