import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const Button: React.FC<ButtonProps> = ({ children, ...props }) => (
  <button className="px-2 py-1 rounded bg-blue-600 text-white" {...props}>
    {children}
  </button>
);
