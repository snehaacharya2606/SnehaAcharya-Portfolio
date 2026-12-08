const rawOrigins = process.env.FRONTEND_ORIGIN || "http://localhost:3000";
const normalizedOrigins = rawOrigins
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

/**
 * Centralized application configuration.
 * Reads values from environment variables with safe development defaults.
 */
export const appConfig = {
  port: Number(process.env.PORT) || 3001,
  apiPrefix: process.env.API_PREFIX || "api",
  frontendOrigin:
    normalizedOrigins.length === 1 ? normalizedOrigins[0] : normalizedOrigins,
};
