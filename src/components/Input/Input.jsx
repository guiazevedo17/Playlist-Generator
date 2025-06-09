// src/components/Input.jsx
import React, { useState } from 'react';
import { InputMask } from '@react-input/mask';
import { Eye, EyeOff } from 'lucide-react';
import './Input.css';

const Input = ({ style = 'form', placeholder = '', type = 'text', ...rest }) => {
  const inputClass = style === 'prompt' ? 'input prompt' : 'input form';

  const [showPassword, setShowPassword] = useState(false);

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

  if (type === 'password') {
    return (
      <div className="input-password-wrapper">
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          className={inputClass}
          {...rest}
        />
        <button
          type="button"
          aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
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
