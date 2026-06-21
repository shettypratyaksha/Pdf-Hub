interface User {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

const AUTH_STORAGE_KEY = "pdfhub_auth";

export const authService = {
  // Get current auth state from localStorage
  getAuthState(): AuthState {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) {
      return {
        user: null,
        token: null,
        isAuthenticated: false,
      };
    }
    return JSON.parse(stored);
  },

  // Login with email and password
  async login(
    email: string,
    password: string
  ): Promise<{ success: boolean; user?: User; error?: string }> {
    // Simulate API call with validation
    if (!email || !password) {
      return { success: false, error: "Email and password are required" };
    }

    if (!email.includes("@")) {
      return { success: false, error: "Invalid email format" };
    }

    if (password.length < 6) {
      return {
        success: false,
        error: "Password must be at least 6 characters",
      };
    }

    // Simulate successful login
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        fullName: email.split("@")[0],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        createdAt: new Date().toISOString(),
      };

      const token = Math.random().toString(36).substr(2);

      const authState: AuthState = {
        user,
        token,
        isAuthenticated: true,
      };

      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));

      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: "Login failed. Please try again.",
      };
    }
  },

  // Sign up with email, password, and full name
  async signup(
    fullName: string,
    email: string,
    password: string,
    confirmPassword: string
  ): Promise<{ success: boolean; user?: User; error?: string }> {
    // Validation
    if (!fullName || !email || !password || !confirmPassword) {
      return { success: false, error: "All fields are required" };
    }

    if (!email.includes("@")) {
      return { success: false, error: "Invalid email format" };
    }

    if (password.length < 6) {
      return {
        success: false,
        error: "Password must be at least 6 characters",
      };
    }

    if (password !== confirmPassword) {
      return { success: false, error: "Passwords do not match" };
    }

    // Simulate successful signup
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        fullName,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        createdAt: new Date().toISOString(),
      };

      const token = Math.random().toString(36).substr(2);

      const authState: AuthState = {
        user,
        token,
        isAuthenticated: true,
      };

      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));

      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: "Signup failed. Please try again.",
      };
    }
  },

  // Logout
  logout(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.getAuthState().isAuthenticated;
  },

  // Get current user
  getCurrentUser(): User | null {
    return this.getAuthState().user;
  },

  // Get auth token
  getToken(): string | null {
    return this.getAuthState().token;
  },

  // Social login (mock)
  async loginWithGoogle(): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const email = `user-${Math.random().toString(36).substr(7)}@gmail.com`;
      return this.login(email, "google-oauth-token");
    } catch (error) {
      return { success: false, error: "Google login failed" };
    }
  },

  // GitHub login (mock)
  async loginWithGitHub(): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const email = `user-${Math.random().toString(36).substr(7)}@github.com`;
      return this.login(email, "github-oauth-token");
    } catch (error) {
      return { success: false, error: "GitHub login failed" };
    }
  },
};
