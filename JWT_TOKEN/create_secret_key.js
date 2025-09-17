const crypto = require('crypto');

// สร้าง secret key ที่มีความยาว 32 ไบต์และแปลงเป็น hexadecimal
const secretKey = crypto.randomBytes(32).toString('hex');
console.log(secretKey);
