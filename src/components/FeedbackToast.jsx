import { CheckCircle2, X, AlertCircle } from "lucide-react";
import { useEffect } from "react";
export default function FeedbackToast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, 3200);
    return () => clearTimeout(timer);
  }, [toast, onClose]);
  if (!toast) return null;
  const Icon = toast.type === "error" ? AlertCircle : CheckCircle2;
  return <div className={`toast toast-${toast.type}`} role="status"><Icon size={19} /><span>{toast.message}</span><button onClick={onClose} aria-label="Fechar aviso"><X size={17} /></button></div>;
}
