import React, { type ReactNode } from 'react';
import './FormContainer.css';

interface FormContainerProps {
  children: ReactNode;
  onSubmit: (e: React.FormEvent) => void;
}

export const FormContainer = ({ children, onSubmit }: FormContainerProps) => {
  return (
    <form onSubmit={onSubmit} className="generated-form">
      {children}
    </form>
  );
};
