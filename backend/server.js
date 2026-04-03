require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: 'root',
  password: '123456',
  database: 'clinic'
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// GET bệnh nhân
app.get('/patients', (req, res) => {
  db.query('SELECT * FROM patients', (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// POST bệnh nhân
app.post('/patients', (req, res) => {
  const { name, age } = req.body;
  db.query(
    'INSERT INTO patients (name, age) VALUES (?, ?)',
    [name, age],
    (err, result) => {
      if (err) throw err;
      res.json({ message: 'Added' });
    }
  );
});
app.get('/about', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>About Me</title>
        <style>
          body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: linear-gradient(to right, #4facfe, #00f2fe);
          }

          header {
            background: #333;
            color: white;
            padding: 15px;
            text-align: center;
            font-size: 24px;
            font-weight: bold;
          }

          .container {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 80vh;
          }

          .card {
            background: white;
            padding: 30px;
            width: 450px;
            border-radius: 15px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
            text-align: center;
          }

          .avatar {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            margin-bottom: 15px;
            border: 3px solid #4facfe;
          }

          h2 {
            margin: 10px 0;
          }

          p {
            font-size: 18px;
            margin: 5px 0;
          }

          .info {
            margin-top: 20px;
            text-align: left;
          }

          .info p {
            padding: 8px;
            border-bottom: 1px solid #ddd;
          }

          footer {
            background: #333;
            color: white;
            text-align: center;
            padding: 10px;
            position: fixed;
            bottom: 0;
            width: 100%;
          }
        </style>
      </head>

      <body>

        <header>
          🌐 Student Information Page
        </header>

        <div class="container">
          <div class="card">

            <img class="avatar" src="https://i.pravatar.cc/150" />

            <h2>Nguyễn Hứa Quang Nghĩa</h2>

            <div class="info">
              <p><b>MSSV:</b> 2251220150</p>
              <p><b>Lớp:</b> 22CT1</p>
              <p><b>Ứng dụng:</b> Quản lý khám bệnh</p>
              <p><b>Môn học:</b> DevOps cơ bản</p>
            </div>

          </div>
        </div>

        <footer>
          © 2026 - Clinic App | DevOps Project
        </footer>

      </body>
    </html>
  `);
});
app.listen(process.env.PORT, () => {
  console.log('Server running');
});