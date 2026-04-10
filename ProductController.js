const ProductService = require('../services/ProductService')

class ProductController {
  async findAll(req, res) {
    try {
      const products = await ProductService.findAll()
      return res.status(200).json(products)
    } catch (error) {
      return res.status(500).json({ message: error.message })
    }
  }

  async findById(req, res) {
    try {
      const product = await ProductService.findById(req.params.id)
      return res.status(200).json(product)
    } catch (error) {
      return res.status(404).json({ message: error.message })
    }
  }

  async create(req, res) {
    try {
      const product = await ProductService.create(req.body)
      return res.status(201).json(product)
    } catch (error) {
      return res.status(400).json({ message: error.message })
    }
  }

  async update(req, res) {
    try {
      const product = await ProductService.update(req.params.id, req.body)
      return res.status(200).json(product)
    } catch (error) {
      return res.status(400).json({ message: error.message })
    }
  }

  async delete(req, res) {
    try {
      await ProductService.delete(req.params.id)
      return res.status(200).json({ message: 'Produto deletado com sucesso' })
    } catch (error) {
      return res.status(400).json({ message: error.message })
    }
  }
}

module.exports = new ProductController()