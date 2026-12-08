const { spawn } = require("node:child_process");

const TEST_PORT = process.env.SMOKE_TEST_PORT || "3101";
const HEALTH_URL = `http://127.0.0.1:${TEST_PORT}/api/health`;
const MAX_ATTEMPTS = 20;
const RETRY_DELAY_MS = 500;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForHealth() {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(HEALTH_URL);
      if (response.ok) {
        const payload = await response.json();
        if (payload?.success && payload?.data?.status === "ok") {
          console.log(`Health check passed on attempt ${attempt}:`, payload);
          return;
        }
      }
    } catch {
      // Server still booting; retry after delay
    }
    await wait(RETRY_DELAY_MS);
  }
  throw new Error(`Health check timed out at ${HEALTH_URL}`);
}

async function run() {
  const child = spawn(process.execPath, ["dist/main.js"], {
    env: { ...process.env, PORT: TEST_PORT },
    stdio: "inherit",
  });

  try {
    await waitForHealth();
  } finally {
    child.kill("SIGTERM");
  }
}

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

