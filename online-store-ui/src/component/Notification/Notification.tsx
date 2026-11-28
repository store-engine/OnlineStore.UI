import { Toast } from "react-bootstrap";
import { ToastType } from "./ToastType";

function Notification({ toast, closeToast }: Props) {
  return (
    <Toast
      onClose={() => closeToast(toast.id)}
      show={!!toast.message}
      bg={toast.type}
      className="rounded me-2"
      key={toast.id}
      autohide={true}
      delay={9000}
      animation={true}
    >
      <Toast.Header>
        <img src="holder.js/20x20?text=%20" className="rounded me-2" alt="" />
        <strong className="me-auto">{toast.header}</strong>
        <small>{toast.type?.toLowerCase()}</small>
      </Toast.Header>
      <Toast.Body className={"text-black"}>{toast.message}</Toast.Body>
    </Toast>
  );
}

interface Props {
  closeToast: (id: string) => void;
  toast: { id: string; message: string; header: string; type?: ToastType };
}

export default Notification;
