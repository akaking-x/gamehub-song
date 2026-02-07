const mongoose = require('mongoose');

const instanceSchema = new mongoose.Schema({
  canName: { type: String, required: true },
  chiName: { type: String, required: true },
  subdomain: { type: String, required: true, unique: true },
  subdomainPunycode: { type: String, required: true, unique: true },
  active: { type: Boolean, default: true },
}, { timestamps: true });

instanceSchema.index({ subdomainPunycode: 1 });

module.exports = mongoose.model('Instance', instanceSchema);
