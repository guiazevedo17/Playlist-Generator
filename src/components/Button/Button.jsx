import React from 'react';
import './Button.css';

const Button = ({ onClick, isPrimary = true, children }) => {
  const buttonClass = isPrimary ? 'btn btn-primary' : 'btn btn-secondary';

  return (
    <button className={buttonClass} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
