import { apiRequest } from "@/lib/api/client";

export async function fetchDashboard(token: string) {
  return apiRequest("/dashboard/overview", {
    method: "GET",
    token
  });
}

export async function fetchCurrentTenant(token: string, tenantId: string) {
  return apiRequest("/tenants/current", {
    method: "GET",
    token,
    tenantId
  });
}

export async function fetchIntegrations(token: string) {
  return apiRequest("/integrations", {
    method: "GET",
    token
  });
}

export async function simulatePost(
  token: string,
  payload: {
    platform: string;
    format: string;
    topic: string;
    description: string;
  }
) {
  return apiRequest("/predictions/post-simulator", {
    method: "POST",
    token,
    body: JSON.stringify(payload)
  });
}
