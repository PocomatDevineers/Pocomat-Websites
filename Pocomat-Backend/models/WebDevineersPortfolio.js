const mongoose = require('mongoose');

const wdPortfolioSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true, default: 'website' },
  image: { type: String, default: '' },
  description: { type: String, default: '' },
  client: { type: String, default: '' },
  tech: { type: [String], default: [] },
  liveUrl: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('WebDevineersPortfolio', wdPortfolioSchema);
