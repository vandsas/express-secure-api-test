const connectDB = require("../db");

exports.getAllProducts = async (req, res) => {
  try {
    const [product] = await connectDB.query("SELECT * FROM products");
    res.json({
      message: `hello ${req.user.username} (Role: ${req.user.role})`,
      products: product,
    });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
};

exports.createProducts = async (req, res) => {
  try {
    const { name } = req.body;
    const ownerId = req.user.id;

    const [result] = await connectDB.query("INSERT INTO products (name, ownerId) VALUES (?, ?)", [name, ownerId]);
    res.status(201).json({ message: "success create product", productId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
};

exports.updateProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const [result] = await connectDB.query("UPDATE products SET name = ? WHERE id = ?", [name, id]);
    if (result.affectedRows === 0) {
      res.status(404).json({ message: "product not found" });
    }
    res.json({ message: "success update product" });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
};

exports.deleteProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await connectDB.query("DELETE FROM products WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      res.status(404).json({ message: "product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
};
