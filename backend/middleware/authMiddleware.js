import jwt from "jsonwebtoken";

export const authMiddleware = (
  req,
  res,
  next
) => {

  try {

    const authHeader =
      req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        error: "Access denied. No token provided."
      });
    }

    const token =
      authHeader.split(" ")[1];

    // Verify token
    const decoded =
      jwt.verify(
        token,
        process.env.JWT_SECRET_KEY
      );

    // Attach user data to request
    req.user = decoded;

    // Continue to controller
    next();

  } catch (err) {

    return res.status(401).json({
      error: "Invalid or expired token"
    });
  }
};