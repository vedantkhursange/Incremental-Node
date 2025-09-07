const User = require('../models/user');
const { generateToken } = require('../middleware/auth');

async function addUser(req, res) {
  try {
    await User.create(req.body);
    return res.status(200).json({ message: 'Success' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function getUserByEmailAndPassword(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const token = generateToken(user._id);
    return res.status(200).json({
      username: user.username,
      userRole: user.userRole,
      token,
      id: user._id
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  addUser,
  getUserByEmailAndPassword
};
