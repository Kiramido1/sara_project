const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Types for API requests and responses
export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'admin' | 'store_owner' | 'agent';
  createdAt?: string;
}

// Helper function to make API requests with credentials
export const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    credentials: 'include', // Always include cookies
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(url, defaultOptions);
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || 'An error occurred');
  }
  
  return response.json();
};

// Auth API functions
export const authApi = {
  register: (data: RegisterData): Promise<{ user: User }> =>
    apiRequest('/api/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    
  login: (data: LoginData): Promise<{ user: User }> =>
    apiRequest('/api/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    
  logout: (): Promise<{ ok: boolean }> =>
    apiRequest('/api/logout', {
      method: 'POST',
    }),
    
  getProfile: (): Promise<User> =>
    apiRequest('/api/me'),
};



