import React from 'react';
import './TextInput.css';

interface TextInputProps {
    label: string;
    type?: 'text' | 'email' | 'password' | 'date';
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
    required?: boolean;
}

const TextInput: React.FC<TextInputProps> = ({
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    error,
    required = false,
}) => {
    return (
        <div className="text-input-container">
            <label className="text-input-label">
                {label}
                {required && <span className="text-input-required"> *</span>}
            </label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className={`text-input ${error ? 'text-input--error' : ''}`}
            />
            {error && <span className="text-input-error-message">{error}</span>}
        </div>
    );
};

export default TextInput;
