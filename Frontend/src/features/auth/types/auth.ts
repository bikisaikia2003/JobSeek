/**
 * Payload sent to the backend when registering a user.
 */
export interface RegisterRequest {
  email: string;
  password: string;
}

/**
 * Payload sent to the backend when logging in.
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Response returned after successful registration.
 */
export interface RegisterResponse {
  message: string;
  user_id: string;
}

/**
 * Response returned after successful login.
 */
export interface LoginResponse {
  message: string;
  user_id: string;
}
