// backend/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Product from "./models/Product.js";
import Order from "./models/Order.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/garba-choco";

// Produits de démonstration
const sampleProducts = [
  {
    nom: "Garba Classique",
    description:
      "Délicieux poisson frit servi avec de l'attiéké frais, des oignons caramélisés et une sauce piquante maison. Un incontournable de la street food ivoirienne !",
    prix: 1500,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    categorie: "Garba",
  },
  {
    nom: "Garba Spécial",
    description:
      "Notre version premium avec un poisson grillé XXL, accompagné d'attiéké, de légumes grillés et de notre sauce secrète aux épices. Pour les vrais gourmets !",
    prix: 2500,
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800",
    categorie: "Garba",
  },
  {
    nom: "Garba Végétarien",
    description:
      "Option végétarienne avec attiéké, avocat, plantain frit, légumes sautés et sauce tomate épicée. Savoureux et équilibré !",
    prix: 1800,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    categorie: "Garba",
  },
  {
    nom: "Garba Mixte",
    description:
      "Combinaison parfaite de poisson frit et grillé, attiéké, banane plantain frite et sauce alloco. Le meilleur des deux mondes !",
    prix: 3000,
    image:
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800",
    categorie: "Garba",
  },
];

// Fonction d'initialisation
async function seedDatabase() {
  try {
    // Connexion à MongoDB
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connecté à MongoDB");

    // Nettoyage des collections
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log("🗑️  Base de données nettoyée");

    // Création d'un administrateur
    const admin = new User({
      nom: "Administrateur Garba Choco",
      email: "admin@garbachoco.ci",
      mot_de_passe: "admin123",
      role: "admin",
    });
    await admin.save();
    console.log("👤 Administrateur créé (admin@garbachoco.ci / admin123)");

    // Création d'un client de test
    const client = new User({
      nom: "Client Test",
      email: "client@test.ci",
      mot_de_passe: "client123",
      role: "client",
    });
    await client.save();
    console.log("👤 Client test créé");

    // Création des produits
    const products = await Product.insertMany(sampleProducts);
    console.log(`🍲 ${products.length} produits ajoutés`);

    // Création de commandes de démonstration
    const sampleOrders = [
      {
        client_nom: "Kouassi Jean",
        client_telephone: "+2250712345678",
        produit_id: products[0]._id,
        quantite: 2,
        montant_total: products[0].prix * 2,
        statut: "livrée",
      },
      {
        client_nom: "Adjoua Marie",
        client_telephone: "+2250598765432",
        produit_id: products[1]._id,
        quantite: 1,
        montant_total: products[1].prix,
        statut: "en attente",
      },
    ];
    await Order.insertMany(sampleOrders);
    console.log(`📦 ${sampleOrders.length} commandes de démonstration créées`);

    console.log("\n✨ Base de données initialisée avec succès !");
    process.exit(0);
  } catch (error) {
    console.error("❌ Erreur lors de l'initialisation :", error);
    process.exit(1);
  }
}

// Exécution
seedDatabase();
