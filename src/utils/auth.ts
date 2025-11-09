// Mock authentication utilities

const TOKEN_KEY = "swapi_token";
const REFRESH_TOKEN_KEY = "swapi_refresh_token";
const TOKEN_EXPIRY_KEY = "swapi_token_expiry";

// Mock user credentials (in real app, this would be handled by backend)
const MOCK_CREDENTIALS = {
  username: "admin",
  password: "password123",
};

// Generate a mock JWT token (simplified, not a real JWT)
function generateMockToken(expiresInMinutes: number = 15): string {
  const expiry = Date.now() + expiresInMinutes * 60 * 1000;
  return `mock_jwt_${btoa(JSON.stringify({ expiry, username: "admin" }))}`;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export async function login(
  username: string,
  password: string
): Promise<AuthResponse> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (
    username === MOCK_CREDENTIALS.username &&
    password === MOCK_CREDENTIALS.password
  ) {
    const token = generateMockToken(15); // 15 minutes
    const refreshToken = generateMockToken(60 * 24 * 7); // 7 days
    const expiresIn = 15 * 60 * 1000; // 15 minutes in milliseconds

    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    localStorage.setItem(TOKEN_EXPIRY_KEY, String(Date.now() + expiresIn));

    return { token, refreshToken, expiresIn };
  }

  throw new Error("Invalid credentials");
}

export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(TOKEN_EXPIRY_KEY);
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  const token = getToken();
  if (!token) return false;

  const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);
  if (!expiry) return false;

  // Check if token is expired
  if (Date.now() > Number(expiry)) {
    // Try to refresh
    return refreshTokenIfNeeded();
  }

  return true;
}

export function refreshTokenIfNeeded(): boolean {
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refreshToken) {
    logout();
    return false;
  }

  // Mock token refresh - in real app, this would call an API
  try {
    const newToken = generateMockToken(15);
    const expiresIn = 15 * 60 * 1000;

    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(TOKEN_EXPIRY_KEY, String(Date.now() + expiresIn));

    return true;
  } catch (error) {
    logout();
    return false;
  }
}

// Set up silent token refresh
export function setupTokenRefresh(): void {
  // Check token expiry every minute
  setInterval(() => {
    const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);
    if (expiry && Date.now() > Number(expiry) - 5 * 60 * 1000) {
      // Refresh if token expires in less than 5 minutes
      refreshTokenIfNeeded();
    }
  }, 60 * 1000); // Check every minute
}
