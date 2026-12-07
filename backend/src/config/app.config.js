/**
 * Centralized application configuration.
 * Reads values from environment variables with safe development defaults.
 */
export const appConfig = {
  port: Number(process.env.PORT) || 3001,
  apiPrefix: process.env.API_PREFIX || "api",
  frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
};
