export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  tenantId: string;
  role: string;
}

export interface AuthSession {
  accessToken: string;
  user: AuthUser;
}

const TOKEN_KEY = "access_token";
const USER_KEY = "user";

export function saveSession(session: AuthSession) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(TOKEN_KEY, session.accessToken);
  window.localStorage.setItem(USER_KEY, JSON.stringify(session.user));
}

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  const accessToken = window.localStorage.getItem(TOKEN_KEY);
  const serializedUser = window.localStorage.getItem(USER_KEY);

  if (!accessToken || !serializedUser) {
    return null;
  }

  try {
    return {
      accessToken,
      user: JSON.parse(serializedUser) as AuthUser
    };
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}
