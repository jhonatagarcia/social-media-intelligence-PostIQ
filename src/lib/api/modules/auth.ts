import { apiRequest } from "@/lib/api/client";
import type { AuthSession } from "@/lib/auth/session";

interface AuthPayload {
  email: string;
  password: string;
}

interface RegisterPayload extends AuthPayload {
  fullName: string;
  workspaceName: string;
}

export async function login(payload: AuthPayload) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload)
  }) as Promise<AuthSession>;
}

export async function register(payload: RegisterPayload) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload)
  }) as Promise<AuthSession>;
}
