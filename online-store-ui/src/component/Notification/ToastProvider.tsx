import { useState, PropsWithChildren } from "react";
import { ToastContext, ToastProps } from "./ToastContext";
import Notification from "./Notification";
import { ToastType } from "./ToastType";
import { ToastContainer } from "react-bootstrap";
import { v4 as uuidv4 } from "uuid";

interface ToastProviderProps {
  id: string;
  message: string;
  header: string;
  type?: ToastType;
}

export const ToastProvider = ({ children }: PropsWithChildren) => {
  const [toasts, setToasts] = useState<ToastProviderProps[]>([]);

  const showToast = ({
    message,
    header,
    type = ToastType.SUCCESS,
  }: ToastProps) => {
    const newToast = { id: generateUniqueId(), message, header, type };
    setToasts((prevToasts) => [...prevToasts, newToast]);
  };

  const generateUniqueId = () => {
    return uuidv4();
  };

  const closeToast = (id: string) => {
    setToasts(toasts.filter((a) => a.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer
        className="p-3"
        position={"top-end"}
        style={{ zIndex: 9999 }}
      >
        {toasts.map((toast) => (
          <Notification key={toast.id} toast={toast} closeToast={closeToast} />
        ))}
      </ToastContainer>
    </ToastContext.Provider>
  );
};
