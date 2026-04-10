const User = require('../models/User')

class UserRepository {
  async findAll() {
    return await User.findAll()
  }

  async findById(id) {
    return await User.findByPk(id)
  }

  async create(data) {
    return await User.create(data)
  }

  async update(id, data) {
    await User.update(data, { where: { id } })
    return await User.findByPk(id)
  }

  async delete(id) {
    return await User.destroy({ where: { id } })
  }
}

module.exports = new UserRepository()