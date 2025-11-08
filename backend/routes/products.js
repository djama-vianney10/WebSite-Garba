import express from "express";
import multer from "multer";
import path from "path";
import Product from "../models/Product.js";
import { authMiddleware, adminMiddleware } from "../middleware/authentification.js";

const router = express.Router();

// ==========================
// Configuration Multer pour upload d'images
// ==========================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|webp/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Seules les images (JPEG, PNG, WEBP) sont acceptées"));
    }
  },
});

// ==========================
// GET tous les produits (public)
// ==========================
router.get("/", async (req, res) => {
  try {
    const { search, categorie } = req.query;
    let query = {};

    if (search) {
      query.nom = { $regex: search, $options: "i" };
    }

    if (categorie) {
      query.categorie = categorie;
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération des produits", error: error.message });
  }
});

// ==========================
// GET un produit par ID (public)
// ==========================
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }
    res.json(product);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la récupération du produit", error: error.message });
  }
});

// ==========================
// POST créer un produit (admin)
// ==========================
router.post("/", authMiddleware, adminMiddleware, upload.single("image"), async (req, res) => {
  try {
    const { nom, description, prix, categorie } = req.body;

    if (!nom || !description || !prix) {
      return res.status(400).json({ message: "Nom, description et prix sont requis" });
    }

    const productData = {
      nom,
      description,
      prix: parseFloat(prix),
      categorie: categorie || "Garba",
    };

    if (req.file) {
      productData.image = `/uploads/${req.file.filename}`;
    }

    const product = new Product(productData);
    await product.save();

    res.status(201).json({
      message: "Produit ajouté avec succès",
      product,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la création du produit", error: error.message });
  }
});

// ==========================
// PUT modifier un produit (admin)
// ==========================
router.put("/:id", authMiddleware, adminMiddleware, upload.single("image"), async (req, res) => {
  try {
    const { nom, description, prix, categorie } = req.body;

    const updateData = {
      nom,
      description,
      prix: prix ? parseFloat(prix) : undefined,
      categorie,
    };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }

    res.json({
      message: "Produit mis à jour avec succès",
      product,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour du produit", error: error.message });
  }
});

// ==========================
// DELETE supprimer un produit (admin)
// ==========================
router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Produit introuvable" });
    }

    res.json({ message: "Produit supprimé avec succès" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression du produit", error: error.message });
  }
});

export default router;
