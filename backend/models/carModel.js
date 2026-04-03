const pool = require('../config/db');

const CarModel = {
  // Get all cars with filters
  async getAll({ make, model, year_min, year_max, price_min, price_max, city, fuel_type, transmission, condition, sort, page = 1, limit = 12 }) {
    const offset = (page - 1) * limit;
    const conditions = ["c.status = 'active'"];
    const values = [];
    let i = 1;

    if (make) { conditions.push(`c.make ILIKE $${i++}`); values.push(`%${make}%`); }
    if (model) { conditions.push(`c.model ILIKE $${i++}`); values.push(`%${model}%`); }
    if (year_min) { conditions.push(`c.year >= $${i++}`); values.push(year_min); }
    if (year_max) { conditions.push(`c.year <= $${i++}`); values.push(year_max); }
    if (price_min) { conditions.push(`c.price >= $${i++}`); values.push(price_min); }
    if (price_max) { conditions.push(`c.price <= $${i++}`); values.push(price_max); }
    if (city) { conditions.push(`c.city ILIKE $${i++}`); values.push(`%${city}%`); }
    if (fuel_type) { conditions.push(`c.fuel_type = $${i++}`); values.push(fuel_type); }
    if (transmission) { conditions.push(`c.transmission = $${i++}`); values.push(transmission); }
    if (condition) { conditions.push(`c.condition = $${i++}`); values.push(condition); }

    const orderMap = {
      'price_asc': 'c.price ASC',
      'price_desc': 'c.price DESC',
      'year_desc': 'c.year DESC',
      'newest': 'c.created_at DESC',
    };
    const orderBy = orderMap[sort] || 'c.created_at DESC';

    const where = conditions.join(' AND ');

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM cars c WHERE ${where}`, values
    );

    values.push(limit, offset);
    const result = await pool.query(
      `SELECT c.*, u.name as seller_name, u.phone as seller_phone,
        (SELECT image_url FROM car_images WHERE car_id = c.id AND is_primary = TRUE LIMIT 1) as primary_image
       FROM cars c
       JOIN users u ON c.user_id = u.id
       WHERE ${where}
       ORDER BY ${orderBy}
       LIMIT $${i++} OFFSET $${i++}`,
      values
    );

    return { cars: result.rows, total: parseInt(countResult.rows[0].count) };
  },

  // Get single car by ID
  async getById(id) {
    const car = await pool.query(
      `SELECT c.*, u.name as seller_name, u.phone as seller_phone, u.email as seller_email, u.city as seller_city
       FROM cars c JOIN users u ON c.user_id = u.id
       WHERE c.id = $1 AND c.status = 'active'`,
      [id]
    );
    if (!car.rows[0]) return null;

    const images = await pool.query(
      `SELECT * FROM car_images WHERE car_id = $1 ORDER BY is_primary DESC`,
      [id]
    );

    return { ...car.rows[0], images: images.rows };
  },

  // Create car listing
  async create(data) {
    const { user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition } = data;
    const result = await pool.query(
      `INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
      [user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition]
    );
    return result.rows[0];
  },

  // Add car image
  async addImage(car_id, image_url, is_primary = false) {
    await pool.query(
      `INSERT INTO car_images (car_id, image_url, is_primary) VALUES ($1, $2, $3)`,
      [car_id, image_url, is_primary]
    );
  },

  // Get cars by user
  async getByUser(user_id) {
    const result = await pool.query(
      `SELECT c.*, (SELECT image_url FROM car_images WHERE car_id = c.id AND is_primary = TRUE LIMIT 1) as primary_image
       FROM cars c WHERE c.user_id = $1 ORDER BY c.created_at DESC`,
      [user_id]
    );
    return result.rows;
  },

  // Update car
  async update(id, user_id, data) {
    const { title, price, mileage, description, status } = data;
    const result = await pool.query(
      `UPDATE cars SET title=$1, price=$2, mileage=$3, description=$4, status=$5
       WHERE id=$6 AND user_id=$7 RETURNING *`,
      [title, price, mileage, description, status, id, user_id]
    );
    return result.rows[0];
  },

  // Delete car
  async delete(id, user_id) {
    await pool.query(`DELETE FROM cars WHERE id=$1 AND user_id=$2`, [id, user_id]);
  },

  // Featured/recent cars for homepage
  async getFeatured(limit = 8) {
    const result = await pool.query(
      `SELECT c.*, u.name as seller_name,
        (SELECT image_url FROM car_images WHERE car_id = c.id AND is_primary = TRUE LIMIT 1) as primary_image
       FROM cars c JOIN users u ON c.user_id = u.id
       WHERE c.status = 'active'
       ORDER BY c.created_at DESC LIMIT $1`,
      [limit]
    );
    return result.rows;
  }
};

module.exports = CarModel;
