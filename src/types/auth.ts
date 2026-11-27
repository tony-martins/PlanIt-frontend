export type AccountType = "individual" | "organization";
export type UserRole = "user" | "admin";

export interface Avatar {
  url: string;
  public_id: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phoneNo: string | null;
  avatar: Avatar;
  accountType: AccountType;
  role: UserRole;
  isSuspended: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phoneNo?: string;
  avatar?: File | null;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: User;
}
