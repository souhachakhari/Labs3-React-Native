// src/services/appwrite-config.js
import { Client } from "appwrite";
import config from "../config/config";

// Initialize the Appwrite client
const client = new Client();

client
  .setEndpoint(config.APPWRITE_ENDPOINT)
  .setProject(config.APPWRITE_PROJECT_ID);

export default client;