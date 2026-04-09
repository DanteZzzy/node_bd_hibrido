const UserService = require('../services/userService');

class UserController {
  async create(req, res) {
    const user = await UserService.create(req.body);
    return res.status(201).json(user);
  }

  async getAll(req, res) {
    const users = await UserService.findAll();
    return res.json(users);
  }

  async update(req, res) {
    await UserService.update(req.params.id, req.body);
    return res.json({ message: "Usuário atualizado com sucesso" });
  }

  async delete(req, res) {
    await UserService.delete(req.params.id);
    return res.json({ message: "Usuário deletado com sucesso" });
  }
}

module.exports = new UserController();