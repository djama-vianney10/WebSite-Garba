import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

// Routes
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import statsRoutes from "./routes/stats.js";

// ==========================
// Configuration des variables d'environnement
// ==========================
dotenv.config();

// ==========================
// Initialisation de l'application Express
// ==========================
const app = express();

// ==========================
// Middlewares globaux
// ==========================
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json()); // Parser le JSON
app.use(express.urlencoded({ extended: true })); // Parser les données URL-encoded
app.use(morgan("dev")); // Logger les requêtes HTTP
app.use("/uploads", express.static("uploads")); // Servir les images statiques

// ==========================
// Connexion à MongoDB
// ==========================
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/garba-choco", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connecté avec succès"))
  .catch((err) => console.error("❌ Erreur de connexion MongoDB:", err));

// ==========================
// Routes
// ==========================
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/stats", statsRoutes);

// Route de test
app.get("/", (req, res) => {
  res.json({ message: "API Garba Choco - Bienvenue !" });
});

// ==========================
// Gestion des erreurs 404
// ==========================
app.use((req, res) => {
  res.status(404).json({ message: "Route introuvable" });
});

// ==========================
// Démarrage du serveur
// ==========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});
