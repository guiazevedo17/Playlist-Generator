import React from 'react';
import './Button.css';

const Button = ({ onClick, isPrimary = true, className = "", children }) => {
  const buttonClassName = className || "";
  const buttonClass = isPrimary ? 'btn btn-primary' : 'btn btn-secondary';

  return (
    <button className={buttonClass + " " + buttonClassName} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
