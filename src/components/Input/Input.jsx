// src/components/Input.jsx
import React from 'react';
import { InputMask } from '@react-input/mask';
import './Input.css';

const Input = ({ style = 'form', placeholder = '', type = 'text', ...rest }) => {
  const inputClass = style === 'prompt' ? 'input prompt' : 'input form';

  if (type === 'date') {
    return (
      <InputMask
        mask="__/__/____"
        replacement={{ _: /\d/ }}
        placeholder={placeholder}
        className={inputClass}
        {...rest}
      />
    );
  }

  if (style === 'prompt') {
    return (
      <textarea
        placeholder={placeholder}
        className={inputClass}
        {...rest}
      />
    );
  }

  return (
    <input
      type={type}
      placeholder={placeholder}
      className={inputClass}
      {...rest}
    />
  );
};

export default Input;
