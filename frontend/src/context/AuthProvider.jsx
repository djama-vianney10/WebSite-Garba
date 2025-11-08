import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";

// URL de l'API backend Garba Choco
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Configurer axios avec le token si présent
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("token", token);
    } else {
      delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
    }
  }, [token]);

  // Rafraîchir l'utilisateur connecté
  const refreshUser = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      // Créer une route dans ton backend /api/auth/me pour retourner l'utilisateur courant
      const response = await axios.get(`${API_URL}/auth/me`);
      setUser(response.data.user || response.data);
    } catch (err) {
      console.error("Erreur lors du rafraîchissement de l'utilisateur :", err);
      logout();
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  // Connexion
  const login = async (email, mot_de_passe) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { email, mot_de_passe });
      const { token, user } = response.data;
      setToken(token);
      setUser(user);
      setError(null);
      return { success: true, user };
    } catch (err) {
      const message =
        err.response?.data?.message || "Impossible de se connecter. Vérifie tes identifiants.";
      setError(message);
      return { success: false, message };
    }
  };

  // Inscription (optionnelle)
  const register = async (nom, email, mot_de_passe) => {
    try {
      const response = await axios.post(`${API_URL}/auth/register`, { nom, email, mot_de_passe });
      const { token, user } = response.data;
      setToken(token);
      setUser(user);
      setError(null);
      return { success: true, user };
    } catch (err) {
      const message =
        err.response?.data?.message || "Impossible de créer le compte.";
      setError(message);
      return { success: false, message };
    }
  };

  // Déconnexion
  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setError(null);
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
  }, []);

  const value = {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    refreshUser,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading ? children : <div className="text-center mt-5">Chargement...</div>}
    </AuthContext.Provider>
  );
};
