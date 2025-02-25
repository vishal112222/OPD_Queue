export const authConfig = {
  accessTokenExpiresIn: 3600, // 1 hour
  refreshTokenExpiresIn: 604800, // 7 days
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  saltRounds: process.env.saltRounds,
};
