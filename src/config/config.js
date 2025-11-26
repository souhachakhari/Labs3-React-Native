// src/config/config.js
import Constants from "expo-constants";

// Fonction pour récupérer les variables d'environnement
const getEnvVars = () => {
  // Pour Expo Go et builds natifs
  if (Constants.expoConfig?.extra) {
    return {
      APPWRITE_ENDPOINT: Constants.expoConfig.extra.APPWRITE_ENDPOINT,
      APPWRITE_PROJECT_ID: Constants.expoConfig.extra.APPWRITE_PROJECT_ID,
      APPWRITE_DATABASE_ID: Constants.expoConfig.extra.APPWRITE_DATABASE_ID,
      APPWRITE_COLLECTION_ID: Constants.expoConfig.extra.APPWRITE_COLLECTION_ID,
    };
  }

  // Fallback pour le web ou si les variables ne sont pas définies
  console.warn("⚠️ Variables d'environnement non trouvées, utilisation du fallback");
  return {
    APPWRITE_ENDPOINT: "https://cloud.appwrite.io/v1",
    APPWRITE_PROJECT_ID: "6914940f00154b09b387",
    APPWRITE_DATABASE_ID: "6914942600382f67d545",
    APPWRITE_COLLECTION_ID: "69149441000aed8f7c84",
  };
};

const config = getEnvVars();

// Vérifier que les variables sont bien chargées
console.log("✅ Configuration chargée:", {
  endpoint: config.APPWRITE_ENDPOINT,
  projectId: config.APPWRITE_PROJECT_ID ? "✓" : "✗",
  databaseId: config.APPWRITE_DATABASE_ID ? "✓" : "✗",
  collectionId: config.APPWRITE_COLLECTION_ID ? "✓" : "✗",
});

export default config;