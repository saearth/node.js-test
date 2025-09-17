const express = require('express');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// ดึง Secret Key จาก environment variables
const secretKey = process.env.SECRET_KEY;

//console.log("Secret Key:", secretKey);


const app = express();
app.use(express.json());

const SECRET_KEY = secretKey; // ใส่ค่า Secret ที่ปลอดภัยของคุณเอง

// จำลองข้อมูลผู้ใช้ (ในกรณีที่ยังไม่มีฐานข้อมูล)
const users = [
  { username: 'user1', password: 'password1' },
  { username: 'user2', password: 'password2' },
];

// ฟังก์ชันเพื่อสร้าง JWT Token
function generateToken(user) {
  return jwt.sign({ username: user.username }, SECRET_KEY, { expiresIn: '3m' });
}

// Login Endpoint
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  //test request
  //console.log('Received username:', username);
  //console.log('Received password:', password);

  const user = users.find((u) => u.username === username && u.password === password);

  if (user) {
    const token = generateToken(user);
    res.json({ token });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Protected Endpoint ที่ต้องใช้ JWT
app.get('/protected', (req, res) => {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

   // แยก token ออกเป็น Bearer <token>
   const tokenWithoutBearer = token.split(' ')[1];

  jwt.verify(tokenWithoutBearer, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Failed to authenticate token' });
    }

    res.json({ message: 'This is protected data', user: decoded });
  });
});

// เริ่มเซิร์ฟเวอร์
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
