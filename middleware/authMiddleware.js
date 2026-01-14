import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  let token;

  // 1. Header එකේ Authorization තියෙනවද සහ Bearer වලින් පටන් ගන්නවද බලනවා
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Bearer <token> → token එක ගන්නවා
      token = req.headers.authorization.split(" ")[1];

      // Token verify කරනවා
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Token එකේ තියෙන User ID එකෙන් user එක ගන්නවා (password exclude කරලා)
      req.user = await User.findById(decoded.id).select("-password");

      return next(); // next middleware / controller
    } catch (error) {
      console.error(error);
      return res
        .status(401)
        .json({ message: "අවසර නැත, Token එක වැරදියි" });
    }
  }

  // Token එකක් නැත්නම්
  if (!token) {
    return res
      .status(401)
      .json({ message: "අවසර නැත, Token එකක් නැත" });
  }
};

export { protect };
