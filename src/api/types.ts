// Matches your Go User struct
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'client' | 'veterinarian' | 'admin' | 'guest'; // Crucial for your RBAC
  avatar?: string;
}

// Response from /login or /register
export interface AuthResponse {
  token: string;
  user: User;
}

// Login Payload
export interface LoginCredentials {
  email: string;
  password: string;
}

// Register Payload
export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role?: 'client' | 'veterinarian' | 'admin'; // If you allow selecting role on signup
}