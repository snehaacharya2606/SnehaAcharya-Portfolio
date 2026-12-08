/**
 * Frontend API service layer for communicating with the NestJS backend.
 * Each section has its own endpoint function so components stay decoupled from HTTP details.
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

async function requestJson(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    cache: "no-store",
  });

  const payload = await response.json();

  if (!response.ok || !payload.success) {
    throw new Error(payload.message || "Failed to fetch portfolio data");
  }

  return payload.data;
}

export async function fetchNavigation() {
  return requestJson("/portfolio/navigation");
}

export async function fetchHero() {
  return requestJson("/profile/hero");
}

export async function fetchPhilosophy() {
  return requestJson("/profile/philosophy");
}

export async function fetchProjects(tag) {
  const query = tag ? `?tag=${encodeURIComponent(tag)}` : "";
  return requestJson(`/projects${query}`);
}

export async function fetchExperience() {
  return requestJson("/experience");
}

export async function fetchContact() {
  return requestJson("/profile/contact");
}
