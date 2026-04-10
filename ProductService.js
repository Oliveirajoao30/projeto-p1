const ProductRepository = require('../repositories/ProductRepository')

class ProductService {
  async findAll() {
    return await ProductRepository.findAll()
  }

  async findById(id) {
    const product = await ProductRepository.findById(id)
    if (!product) throw new Error('Produto não encontrado')
    return product
  }

  async create(data) {
    if (!data.name || !data.price) {
      throw new Error('Nome e preço são obrigatórios')
    }
    return await ProductRepository.create(data)
  }

  async update(id, data) {
    await this.findById(id)
    return await ProductRepository.update(id, data)
  }

  async delete(id) {
    await this.findById(id)
    return await ProductRepository.delete(id)
  }
}

module.exports = new ProductService()