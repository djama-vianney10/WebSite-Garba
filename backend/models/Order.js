// backend/models/Order.js
import mongoose from "mongoose"

const orderSchema = new mongoose.Schema({
  client_nom: {
    type: String,
    required: true
  },
  client_telephone: {
    type: String,
    required: true
  },
  produit_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantite: {
    type: Number,
    default: 1
  },
  montant_total: {
    type: Number,
    required: true
  },
  statut: {
    type: String,
    enum: ['en attente', 'livrée', 'annulée'],
    default: 'en attente'
  }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
export default Order;