import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { authMiddleware, adminMiddleware } from "../middleware/authentification.js";

const router = express.Router();

// ==========================
// GET statistiques (admin)
// ==========================
router.get("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(startOfDay);
    startOfWeek.setDate(startOfDay.getDate() - startOfDay.getDay());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    // Commandes par période
    const [ordersToday, ordersWeek, ordersMonth, ordersTotal] = await Promise.all([
      Order.countDocuments({ createdAt: { $gte: startOfDay } }),
      Order.countDocuments({ createdAt: { $gte: startOfWeek } }),
      Order.countDocuments({ createdAt: { $gte: startOfMonth } }),
      Order.countDocuments(),
    ]);

    // Produits les plus commandés
    const topProducts = await Order.aggregate([
      { $group: { _id: "$produit_id", total: { $sum: "$quantite" } } },
      { $sort: { total: -1 } },
      { $limit: 5 },
    ]);

    const topProductsDetails = await Promise.all(
      topProducts.map(async (item) => {
        const product = await Product.findById(item._id);
        return {
          produit: product ? product.nom : "Inconnu",
          total: item.total,
        };
      })
    );

    // Revenus totaux pour les commandes livrées
    const revenueResult = await Order.aggregate([
      { $match: { statut: "livrée" } },
      { $group: { _id: null, total: { $sum: "$montant_total" } } },
    ]);
    const revenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

    // Commandes par statut
    const ordersByStatus = await Order.aggregate([
      { $group: { _id: "$statut", count: { $sum: 1 } } },
    ]);

    res.json({
      ordersToday,
      ordersWeek,
      ordersMonth,
      ordersTotal,
      topProducts: topProductsDetails,
      revenue,
      ordersByStatus,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des statistiques", error: error.message });
  }
});

export default router;
