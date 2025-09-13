const { Category } = require('../models');

// GET all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll({ order: [['id', 'ASC']] });
    res.status(200).json(categories);
  } catch (err) {
    console.error("❌ ERROR getCategories:", err);
    res.status(500).json({ message: err.message });
  }
};

// POST create category
exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ message: "Name is required" });

    const category = await Category.create({ name: name.trim() });
    res.status(201).json(category);
  } catch (err) {
    console.error("❌ ERROR createCategory:", err);
    res.status(500).json({ message: err.message });
  }
};

// DELETE category
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("DELETE route hit with ID:", id); // debug

    const deleted = await Category.destroy({ where: { id: parseInt(id) } });
    if (!deleted) return res.status(404).json({ message: "Category not found" });

    res.status(200).json({ message: "Category deleted successfully" });
  } catch (err) {
    console.error("❌ ERROR deleteCategory:", err);
    res.status(500).json({ message: err.message });
  }
};
