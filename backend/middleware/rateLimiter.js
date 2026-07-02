import rateLimit from "express-rate-limit";

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    error: "Too many login attempts. Please try again after 15 minutes."
  }
});

export const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: {
    error: "Too many signup attempts. Please try again later."
  }
});

export const  repoCreateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 50,
  message: {
    error: "Too many attempts to create repository. Please try again later."
  }
});

export const  issueLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 50,
  message: {
    error: "Too many attempts to create issue in this repository. Please try again later."
  }
});
// export const aiLimiter = rateLimit({
//   windowMs: 60 * 60 * 1000,
//   max: 20,
//   message: {
//     error: "AI usage limit reached. Please try again later."
//   }
// });

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNDYyMTljZTJkM2Y0Y2MzMzBiNzI5ZSIsImlhdCI6MTc4Mjk4MTAyMCwiZXhwIjoxNzgyOTg0NjIwfQ.oYFWnAEilQFTDG8clIIz9u2lYaHkkEuBXCs1ZwVjAbI