import { apiClient } from "../apiClient";

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

/**
 * Auth API Service
 * Handles authentication endpoints
 */
export const authApi = {
  /**
   * POST /api/auth/signup
   * Creates a new user account
   */
  async signup(
    email: string,
    password: string,
    name?: string
  ): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/signup", {
      email,
      password,
      name,
    });

    // Store token
    apiClient.setToken(response.token);

    return response;
  },

  /**
   * POST /api/auth/login
   * Authenticates a user and returns a token
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/login", {
      email,
      password,
    });

    // Store token
    apiClient.setToken(response.token);

    return response;
  },

  /**
   * POST /api/auth/logout
   * Logs out the current user
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post("/auth/logout", {});
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // Remove token regardless of API call success
      apiClient.setToken(null);
    }
  },

  /**
   * GET /api/profile
   * Gets the current user's profile
   */
  async getProfile(): Promise<User> {
    return apiClient.get<User>("/profile");
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!localStorage.getItem("authToken");
  },
};
