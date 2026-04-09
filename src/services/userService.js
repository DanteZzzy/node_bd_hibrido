const User = require('../models/userModels');

class UserService {
  async create(data) { return await User.create(data); }
  async findAll() { return await User.findAll(); }
  async update(id, data) { return await User.update(data, { where: { id } }); }
  async delete(id) { return await User.destroy({ where: { id } }); }
}

module.exports = new UserService();