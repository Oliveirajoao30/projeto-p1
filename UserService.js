const UserRepository = require('../repositories/UserRepository')

class UserService {
  async findAll() {
    return await UserRepository.findAll()
  }

  async findById(id) {
    const user = await UserRepository.findById(id)
    if (!user) throw new Error('Usuário não encontrado')
    return user
  }

  async create(data) {
    if (!data.name || !data.email) {
      throw new Error('Nome e email são obrigatórios')
    }
    return await UserRepository.create(data)
  }

  async update(id, data) {
    await this.findById(id)
    return await UserRepository.update(id, data)
  }

  async delete(id) {
    await this.findById(id)
    return await UserRepository.delete(id)
  }
}

module.exports = new UserService()