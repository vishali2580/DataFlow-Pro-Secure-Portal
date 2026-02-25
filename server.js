const express = require('express');
const cors = require('cors');
const { Pool } = require('pg'); 
const bcrypt = require('bcryptjs'); // 🛡️ The new Military-Grade Security tool!

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// 1. Connect to your local PostgreSQL database
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'dataflow_db',
    password: 'postgres', // CHANGE THIS to your pgAdmin password!
    port: 5432,
});

pool.connect()
    .then(() => console.log("✅ Securely connected to PostgreSQL!"))
    .catch(err => console.error("❌ Postgres connection error:", err));

// 2. The SECURE REGISTRATION Route
app.post('/api/register', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Check if user already exists
        const userCheck = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userCheck.rows.length > 0) {
            return res.status(400).json({ message: 'Email is already registered.' });
        }

        // 🛡️ BCRYPT MAGIC: Scramble the password before saving!
        const salt = await bcrypt.genSalt(10); // Generates a random mathematical "salt"
        const hashedPassword = await bcrypt.hash(password, salt); // Locks the password

        // Insert the HASHED password into the database, NOT the real one
        await pool.query(
            'INSERT INTO users (email, password) VALUES ($1, $2)', 
            [email, hashedPassword]
        );

        res.status(201).json({ message: 'Registration successful! You can now log in.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during registration.' });
    }
});

// 3. The SECURE LOGIN Route
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find the user in the database
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        // If user doesn't exist, stop immediately
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        // 🛡️ BCRYPT MAGIC: Compare the typed password with the scrambled database password
        const validPassword = await bcrypt.compare(password, user.password);

        if (validPassword) {
            res.status(200).json({ message: 'Authentication successful', token: 'secure-token-123' });
        } else {
            res.status(401).json({ message: 'Invalid email or password.' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login.' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Secure Auth Server running on http://localhost:${PORT}`);
});