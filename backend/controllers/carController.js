const CarModel = require('../models/carModel');
const path = require('path');

const CarController = {
  async getAll(req, res) {
    try {
      const result = await CarModel.getAll(req.query);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getFeatured(req, res) {
    try {
      const cars = await CarModel.getFeatured();
      res.json(cars);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const car = await CarModel.getById(req.params.id);
      if (!car) return res.status(404).json({ error: 'Car not found' });
      res.json(car);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async create(req, res) {
    try {
      const car = await CarModel.create({ ...req.body, user_id: req.user.id });

      // Handle uploaded images
      if (req.files && req.files.length > 0) {
        for (let i = 0; i < req.files.length; i++) {
          const imageUrl = `/uploads/${req.files[i].filename}`;
          await CarModel.addImage(car.id, imageUrl, i === 0);
        }
      }

      res.status(201).json(car);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const car = await CarModel.update(req.params.id, req.user.id, req.body);
      if (!car) return res.status(404).json({ error: 'Car not found or unauthorized' });
      res.json(car);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      await CarModel.delete(req.params.id, req.user.id);
      res.json({ message: 'Listing deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getMyListings(req, res) {
    try {
      const cars = await CarModel.getByUser(req.user.id);
      res.json(cars);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = CarController;
