import { useState, forwardRef } from "react";
import { InputMask } from "@react-input/mask";
import { CircleAlert, Eye, EyeOff } from "lucide-react";
import "./Input.css";

const Input = forwardRef(
  (
    { style = "form", placeholder = "", type = "text", error, ...rest },
    ref
  ) => {
    const inputClass =
      style === "prompt"
        ? "input prompt"
        : "input form" + (error ? " input-error-border" : "");
    const [showPassword, setShowPassword] = useState(false);

    const baseInput = (content) => (
      <div className="input-wrapper">
        {content}
        {error && (
          <div className="error-row">
            <CircleAlert />
            <p>{error}</p>
          </div>
        )}
      </div>
    );

    if (type === "date") {
      return baseInput(
        <div className="input-floating-group">
          <InputMask
            mask="__/__/____"
            replacement={{ _: /\d/ }}
            placeholder=" "
            className={inputClass}
            ref={ref}
            {...rest}
          />
          <label className="floating-label">{placeholder}</label>
        </div>
      );
    }

    if (style === "prompt") {
      return baseInput(
        <textarea
          placeholder={placeholder}
          className={inputClass}
          ref={ref}
          {...rest}
        />
      );
    }

    if (type === "password") {
      return baseInput(
        <div className="input-password-wrapper input-floating-group">
          <input
            type={showPassword ? "text" : "password"}
            placeholder=" "
            className={inputClass}
            ref={ref}
            {...rest}
          />
          <label className="floating-label">{placeholder}</label>
          <button
            type="button"
            aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </button>
        </div>
      );
    }

    return baseInput(
      <div className="input-floating-group">
        <input
          type={type}
          placeholder=" "
          className={inputClass}
          ref={ref}
          {...rest}
        />
        <label className="floating-label">{placeholder}</label>
      </div>
    );
  }
);

export default Input;
