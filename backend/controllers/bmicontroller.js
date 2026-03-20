const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');   // database connection
const BMI = require('../models/BMI');

// REGISTER USER
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const [existingUser] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await db.query(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashedPassword]
    );

    res.status(201).json({
      message: 'User registered successfully',
      userId: result.insertId
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


// LOGIN USER
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = rows[0];

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


// CALCULATE BMI
exports.calculateBMI = async (req, res) => {
  try {

    const { weight, height } = req.body;

    if (!weight || !height) {
      return res.status(400).json({ error: 'Weight and height are required' });
    }

    // Save BMI record (BMI calculation happens inside model)
    const record = await BMI.createRecord(
      req.user.id,
      weight,
      height
    );

    res.status(201).json({
      message: 'BMI calculated successfully',
      record
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
// GET BMI HISTORY
exports.getHistory = async (req, res) => {
  try {
    const records = await BMI.getRecords(req.user.id);
    res.json(records);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};