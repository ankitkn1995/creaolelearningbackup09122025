import React, { createContext, type ReactNode } from 'react';
type ToastType = 'success' | 'error' | 'info';
type ToastContextType = {
  addToast: (message: string, type?: ToastType) => void;
};
type Toast = {
  id: number;
  message: string;
  type: ToastType;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);
const ToastProvider = ({ children }: { children: ReactNode }) => {
  return <div></div>;
};

export default ToastProvider;
