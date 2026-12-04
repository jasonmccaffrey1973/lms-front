import { StyledInputWrapper } from "./Input.styles";
import type { InputProps } from "./Input.types";
import useInput from "./useInput";

const Input = ({
    value,
    onChange,
    placeholder,
    label,
    type = "text",
    className,
    id,
    autoComplete,
    ...inputProps
}: InputProps) => {
    const { id: inputId } = useInput();
    const resolvedId = id ?? inputId
    
    const shouldDisableAutocomplete = type === 'password';
    const resolvedAutocomplete = autoComplete ?? (shouldDisableAutocomplete ? "new-password" : "off")

    return (
        <StyledInputWrapper className={className}>
            {label ? <label htmlFor={resolvedId}>{label}</label> : null}
            <input
                id={resolvedId}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder={placeholder}
                type={type}
                autoComplete={resolvedAutocomplete}
                {...inputProps}
            />

        </StyledInputWrapper>
    );
};

export default Input;