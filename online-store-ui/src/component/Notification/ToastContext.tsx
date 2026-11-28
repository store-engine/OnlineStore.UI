import { createContext, useContext } from "react";
import { ToastType } from "./ToastType";

export interface ToastContextType {
  showToast: (props: ToastProps) => void;
}

export interface ToastProps {
  message: string;
  header: string;
  type?: ToastType;
}

export const ToastContext = createContext<ToastContextType | undefined>(
  undefined
);

//custom hook
export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};