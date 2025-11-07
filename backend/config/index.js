// config/index.js
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Needed for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Determine environment
const ENV = process.env.NODE_ENV || "development";

// Choose correct env file
const envFile =
  ENV === "production"
    ? path.join(__dirname, "../.env.production")
    : path.join(__dirname, "../.env.development");

// Load the env file
dotenv.config({ path: envFile });

const required = (name, value) => {
  if (!value) {
    console.error(`❌ Missing required environment variable: ${name}`);
    process.exit(1);
  }
  return value;
};

const config = {
  env: ENV,
  port: process.env.PORT || 5000,
  mongoURI: required("MONGO_URI", process.env.MONGO_URI),
  jwt: {
    secret: required("JWT_SECRET", process.env.JWT_SECRET),
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  },
  corsOrigin: process.env.CORS_ORIGIN || "*",
};

console.log(`✅ Loaded environment: ${ENV}`);
export default config;