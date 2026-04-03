const pool = require('../config/db');
const bcrypt = require('bcryptjs');

const UserModel = {
  async create({ name, email, password, phone, city }) {
    const hashed = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (name, email, password, phone, city) VALUES ($1,$2,$3,$4,$5) RETURNING id, name, email, phone, city`,
      [name, email, hashed, phone, city]
    );
    return result.rows[0];
  },

  async findByEmail(email) {
    const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);
    return result.rows[0];
  },

  async findById(id) {
    const result = await pool.query(
      `SELECT id, name, email, phone, city, created_at FROM users WHERE id = $1`, [id]
    );
    return result.rows[0];
  },

  async comparePassword(plain, hashed) {
    return bcrypt.compare(plain, hashed);
  },

  // Favorites
  async addFavorite(user_id, car_id) {
    await pool.query(
      `INSERT INTO favorites (user_id, car_id) VALUES ($1,$2) ON CONFLICT DO NOTHING`,
      [user_id, car_id]
    );
  },

  async removeFavorite(user_id, car_id) {
    await pool.query(`DELETE FROM favorites WHERE user_id=$1 AND car_id=$2`, [user_id, car_id]);
  },

  async getFavorites(user_id) {
    const result = await pool.query(
      `SELECT c.*, (SELECT image_url FROM car_images WHERE car_id = c.id AND is_primary = TRUE LIMIT 1) as primary_image
       FROM favorites f JOIN cars c ON f.car_id = c.id
       WHERE f.user_id = $1 AND c.status = 'active'
       ORDER BY f.created_at DESC`,
      [user_id]
    );
    return result.rows;
  }
};

module.exports = UserModel;
