import crypto from 'crypto';

// Génère une chaîne aléatoire de 64 caractères
const secret = crypto.randomBytes(32).toString('hex');

console.log("Votre JWT_SECRET sécurisé :");
console.log(secret);
