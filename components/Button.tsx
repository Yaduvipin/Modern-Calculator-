
import React from 'react';

interface ButtonProps {
  label: string;
  onClick: (label: string) => void;
  className?: string;
  ariaLabel?: string;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, className = '', ariaLabel }) => {
  const baseClasses = "flex items-center justify-center rounded-full text-3xl md:text-4xl font-medium focus:outline-none transition-all duration-200 transform active:scale-95";
  
  const handleClick = () => {
    onClick(label);
  };

  return (
    <button
      onClick={handleClick}
      className={`${baseClasses} ${className}`}
      aria-label={ariaLabel || label}
    >
      {label}
    </button>
  );
};

export default Button;
