const ProductService = require('../services/productService');

class ProductController {
  async create(req, res) {
    const product = await ProductService.create(req.body);
    return res.status(201).json(product);
  }

  async getAll(req, res) {
    const products = await ProductService.findAll();
    return res.json(products);
  }

  async update(req, res) {
    const product = await ProductService.update(req.params.id, req.body);
    return res.json({ message: "Produto atualizado com sucesso" });
  }

  async delete(req, res) {
    await ProductService.delete(req.params.id);
    return res.json({ message: "Produto deletado com sucesso" });
  }
}

module.exports = new ProductController();