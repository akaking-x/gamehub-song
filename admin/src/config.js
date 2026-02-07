module.exports = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/gamehub-admin',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  defaultPasswordB64: process.env.DEFAULT_PASSWORD_B64 || 'YWRtaW4xMjM=', // admin123
  domain: process.env.DOMAIN || 'xn--m-phng-6zb4190dsfa.vn',
};
