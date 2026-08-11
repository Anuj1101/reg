const bcrypt = require("bcryptjs");
const User = require("../model/User");
const jwt = require("jsonwebtoken");
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({
        message: "all credentials are required",
        success: false,
      });
    if (User.findOne({ email: email }))
      return res
        .status(400)
        .json({ message: "user alresdy exist", success: false });
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create(name, email, { password: hashPassword });
    return res.status(201).json({ message: "user registered", success: true });
  } catch (err) {
    err.status(500).json({
      message: "got some error during register",
      error: err.message,
      success: false,
    });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "both are required", success: false });
    const user = await User.findOne({ email: email });
    if (!user)
      return res
        .status(400)
        .json({ message: "User Not found", success: false });
    const isMatched = await bcrypt.compare(password, user.password);
    if (!isMatched)
      return res
        .status(400)
        .json({ message: "password didnt matched", success: false });
    const token = await jwt.sign({id:user._id,name:user.name,email:user.email}, process.env.JWT_SECRET_KEY, {
      expiresIn: "2m",
    });
    return res
      .status(200)
      .json({ message: "logged in successfully", token, success: true });
  } catch (err) {
    res.status(500).json({
      message: "got server error during login",
      err: err.message,
      success: false,
    });
  }
};
module.exports={login,register}