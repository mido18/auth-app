export interface SignUpData {
    email: string;
    name: string;
    password: string;
  }
  
  export interface SignInData {
    email: string;
    password: string;
  }
  
  export interface AuthResponse {
    access_token: string;
  }