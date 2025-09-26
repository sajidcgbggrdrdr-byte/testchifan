// This file is for shared types between the frontend and the backend.
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface RotatorLink {
  id: string;
  urls: string[];
  createdAt: string;
}