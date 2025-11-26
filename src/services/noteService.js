// src/services/noteService.js
import { Databases, ID, Query } from "appwrite";
import client from "./appwrite-config";
import config from "../config/config";

const appwriteDatabase = new Databases(client);

// 🔹 Récupérer toutes les notes pour un utilisateur spécifique
export const getNotes = async (userId) => {
  try {
    const response = await appwriteDatabase.listDocuments(
      config.APPWRITE_DATABASE_ID,
      config.APPWRITE_COLLECTION_ID,
      [Query.equal("userId", userId), Query.orderDesc("$createdAt")]
    );
    return response.documents;
  } catch (error) {
    console.error("❌ Erreur chargement notes:", error);
    return [];
  }
};

// 🔹 Créer une note pour un utilisateur
export const addNote = async (title, content, userId) => {
  try {
    const timestamp = new Date().toISOString();

    const response = await appwriteDatabase.createDocument(
      config.APPWRITE_DATABASE_ID,
      config.APPWRITE_COLLECTION_ID,
      ID.unique(),
      {
        title,
        content,
        userId,
        createdAt: timestamp,
        updatedAt: timestamp,
      }
    );
    console.log("✅ Note créée:", response);
    return response;
  } catch (error) {
    console.error("❌ Erreur création note:", error);
    throw new Error("Impossible d'ajouter la note.");
  }
};

// 🔹 Supprimer une note
export const deleteNote = async (noteId) => {
  if (!noteId) throw new Error("ID de la note manquant.");

  try {
    await appwriteDatabase.deleteDocument(
      config.APPWRITE_DATABASE_ID,
      config.APPWRITE_COLLECTION_ID,
      noteId
    );
    console.log("✅ Note supprimée:", noteId);
    return true;
  } catch (error) {
    console.error("❌ Erreur suppression note:", error);
    throw new Error("Impossible de supprimer la note.");
  }
};

// 🔹 Modifier une note
export const updateNote = async (noteId, data) => {
  try {
    data.updatedAt = new Date().toISOString();

    const response = await appwriteDatabase.updateDocument(
      config.APPWRITE_DATABASE_ID,
      config.APPWRITE_COLLECTION_ID,
      noteId,
      data
    );
    console.log("✅ Note mise à jour:", response);
    return response;
  } catch (error) {
    console.error("❌ Erreur mise à jour note:", error);
    throw new Error("Impossible de modifier la note.");
  }
};