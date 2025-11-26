import { Account, ID } from "appwrite";
import client from "./appwrite-config";

class AuthService {
  constructor() {
    this.account = new Account(client);
  }

  // 🔹 Inscription d’un utilisateur
  async register(email, password, name) {
    try {
      const response = await this.account.create(ID.unique(), email, password, name);
      console.log("✅ User registered:", response);
      return response;
    } catch (error) {
      console.error("❌ Registration error:", error);
      throw error;
    }
  }

  // 🔹 Connexion
  async login(email, password) {
    try {
      const session = await this.account.createEmailPasswordSession(email, password);
      console.log("✅ User logged in:", session);
      return session;
    } catch (error) {
      console.error("❌ Login error:", error);
      throw error;
    }
  }

  // 🔹 Récupérer utilisateur courant
  async getCurrentUser() {
    try {
      const user = await this.account.get();
      console.log("✅ Current user:", user);
      return user;
    } catch (error) {
      console.error("❌ Get user error:", error);
      return null;
    }
  }

  // 🔹 Déconnexion sécurisée
  async logout() {
    try {
      await this.account.deleteSession("current");
      console.log("✅ User logged out");
      return true; // succès
    } catch (error) {
      console.error("❌ Logout error:", error);
      return false; // échec
    }
  }

  // 🔹 Vérifier si connecté
  async isLoggedIn() {
    try {
      const user = await this.getCurrentUser();
      return !!user;
    } catch (error) {
      return false;
    }
  }
}

const authService = new AuthService();
export default authService;