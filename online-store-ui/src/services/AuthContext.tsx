import { createContext, useContext } from 'react';

export interface AuhtProps {
    token: string;
    expiration: string;
    email: string;
    roles: string;
  }

  export interface AuthContextType {
    login: (props: AuhtProps) => void;
    logout: () => void;
    isAuthenticated: boolean;
  }

export const AuthContext = createContext<AuthContextType | undefined>(undefined);


export const useAuth = () => useContext(AuthContext);