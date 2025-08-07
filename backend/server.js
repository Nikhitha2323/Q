// server.js
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json()); // For parsing JSON in POST/PUT

// ✅ GET all students
app.get('/api/students', (req, res) => {
  db.query('SELECT * FROM students', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ✅ POST add student
app.post('/api/students', (req, res) => {
  const { name, email, course, address, mobile, dob } = req.body;
  const sql = 'INSERT INTO students (name, email, course, address, mobile, dob) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [name, email, course, address, mobile, dob], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Student added', id: result.insertId });
  });
});

// ✅ DELETE student
app.delete('/api/students/:id', (req, res) => {
  const studentId = req.params.id;
  db.query('DELETE FROM students WHERE id = ?', [studentId], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Student deleted' });
  });
});

// ✅ PUT update student
app.put('/api/students/:id', (req, res) => {
  const studentId = req.params.id;
  const { name, email, course, address, mobile, dob } = req.body;
  const sql = 'UPDATE students SET name=?, email=?, course=?, address=?, mobile=?, dob=? WHERE id=?';
  db.query(sql, [name, email, course, address, mobile, dob, studentId], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Student updated' });
  });
});

// ✅ Start the server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
