const db = require('../config/database');

class BMI {
  static async createRecord(userId, weight, height) {
    const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
    let category = '';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 25) category = 'Normal';
    else if (bmi < 30) category = 'Overweight';
    else category = 'Obese';

    const [result] = await db.query(
      'INSERT INTO bmi_records (user_id, weight_kg, height_cm, bmi_value, category) VALUES (?, ?, ?, ?, ?)',
      [userId, weight, height, bmi, category]
    );
    return { id: result.insertId, bmi, category };
  }

  static async getRecords(userId) {
    return await db.query(
      'SELECT * FROM bmi_records WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
  }
}

module.exports = BMI;