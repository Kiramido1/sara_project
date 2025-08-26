export interface JwtPayload {
  id: number;
  role: string;
}

export interface RegisterRequestDto {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}



