import { defineConfig, ServerOptions } from "vite";
import react from "@vitejs/plugin-react";
import Joi from "joi";
import dotenv from "dotenv";

dotenv.config();

const envSchema = Joi.object({
  REACT_APP_API_BASE_URL: Joi.string().uri().required(),
});

function validateEnv() {
  const { error, value: envVars } = envSchema.validate({
    REACT_APP_API_BASE_URL: process.env.REACT_APP_API_BASE_URL,
  });
  if (error) {
    throw new Error(`Environment validation error: ${error.message}`);
  }
  return envVars;
}

const envVars = validateEnv();

const createServerConfig = (): ServerOptions => ({
  port: 3500,
  host: "0.0.0.0",
  proxy: {
    "/api": {
      target: envVars.REACT_APP_API_BASE_URL,
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ""),
    },
  },
});

const serverConfig = createServerConfig();

export default defineConfig({
  plugins: [react()],
  server: serverConfig,
  preview: serverConfig,
});
