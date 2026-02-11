export interface User {
    id: string;
    name: string;
    email: string;
    password?: string; // Optional because we don't want to expose this in some contexts
  }