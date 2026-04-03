const UserModel = require('../models/userModel');
const jwt = require('jsonwebtoken');

const generateToken = (user) =>
  jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });

const AuthController = {
  async register(req, res) {
    try {
      const { name, email, password, phone, city } = req.body;
      if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password are required' });

      const existing = await UserModel.findByEmail(email);
      if (existing) return res.status(409).json({ error: 'Email already registered' });

      const user = await UserModel.create({ name, email, password, phone, city });
      const token = generateToken(user);
      res.status(201).json({ user, token });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await UserModel.findByEmail(email);
      if (!user) return res.status(401).json({ error: 'Invalid credentials' });

      const valid = await UserModel.comparePassword(password, user.password);
      if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

      const token = generateToken(user);
      const { password: _, ...safeUser } = user;
      res.json({ user: safeUser, token });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getProfile(req, res) {
    try {
      const user = await UserModel.findById(req.user.id);
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getFavorites(req, res) {
    try {
      const favorites = await UserModel.getFavorites(req.user.id);
      res.json(favorites);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async toggleFavorite(req, res) {
    try {
      const { car_id } = req.body;
      const favorites = await UserModel.getFavorites(req.user.id);
      const exists = favorites.find(f => f.id === parseInt(car_id));

      if (exists) {
        await UserModel.removeFavorite(req.user.id, car_id);
        res.json({ favorited: false });
      } else {
        await UserModel.addFavorite(req.user.id, car_id);
        res.json({ favorited: true });
      }
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = AuthController;
