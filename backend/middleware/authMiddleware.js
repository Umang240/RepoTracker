import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    // Read token from cookie
    const token = req.cookies.token;

    // Check if token exists
    if (!token) {
      return res.status(401).json({
        error: "Access denied. Please login first.",
      });
    }

    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET_KEY
    );

    // Attach user info to request
    req.user = decoded;

    // Continue to next middleware/controller
    next();

  } catch (err) {
    return res.status(401).json({
      error: "Invalid or expired token.",
    });
  }
};