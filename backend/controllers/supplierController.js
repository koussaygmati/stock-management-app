const Supplier = require('../models/Supplier');

// GET all suppliers
exports.getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.findAll({ order: [['id', 'ASC']] });
    res.status(200).json(suppliers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// POST add supplier
exports.createSupplier = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ message: "Name is required" });

    const supplier = await Supplier.create({
      name: name.trim(),
      contact: email?.trim() || null
    });

    res.status(201).json(supplier);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// DELETE supplier
exports.deleteSupplier = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = await Supplier.destroy({ where: { id } });
    if (!deleted) return res.status(404).json({ message: "Supplier not found" });

    res.status(200).json({ message: "Supplier deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
