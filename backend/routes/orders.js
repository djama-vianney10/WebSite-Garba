import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { authMiddleware, adminMiddleware } from "../middleware/authentification.js";

const router = express.Router();

// ==========================
// GET toutes les commandes (admin)
// ==========================
router.get("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("produit_id")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des commandes", error: error.message });
  }
});

// ==========================
// POST créer une commande
// ==========================
router.post("/", async (req, res) => {
  try {
    const { client_nom, client_telephone, produit_id, quantite } = req.body;

    if (!client_nom || !client_telephone || !produit_id) {
      return res.status(400).json({ message: "Tous les champs requis ne sont pas fournis" });
    }

    const product = await Product.findById(produit_id);
    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }

    const order = new Order({
      client_nom,
      client_telephone,
      produit_id,
      quantite: quantite || 1,
      montant_total: product.prix * (quantite || 1),
    });

    await order.save();

    res.status(201).json({
      message: "Commande créée avec succès",
      order,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la création de la commande", error: error.message });
  }
});

// ==========================
// PUT mettre à jour le statut d'une commande (admin)
// ==========================
router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { statut } = req.body;
    if (!statut) {
      return res.status(400).json({ message: "Le statut est requis" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { statut },
      { new: true }
    ).populate("produit_id");

    if (!order) {
      return res.status(404).json({ message: "Commande introuvable" });
    }

    res.json({
      message: "Commande mise à jour avec succès",
      order,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour de la commande", error: error.message });
  }
});

// ==========================
// DELETE supprimer une commande (admin)
// ==========================
router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Commande introuvable" });
    }

    res.json({ message: "Commande supprimée avec succès" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression de la commande", error: error.message });
  }
});

export default router;
