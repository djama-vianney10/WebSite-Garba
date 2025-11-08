// backend/models/Product.js
import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  prix: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800'
  },
  categorie: {
    type: String,
    default: 'Garba'
  }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
export default Product;