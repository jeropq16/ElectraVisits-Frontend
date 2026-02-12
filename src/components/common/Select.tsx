import React from 'react';
import './Select.css';

interface SelectOption {
    value: string | number;
    label: string;
}

interface SelectProps {
    label: string;
    value: string | number;
    onChange: (value: string | number) => void;
    options: SelectOption[];
    error?: string;
    required?: boolean;
}

const Select: React.FC<SelectProps> = ({
    label,
    value,
    onChange,
    options,
    error,
    required = false,
}) => {
    return (
        <div className="select-container">
            <label className="select-label">
                {label}
                {required && <span className="select-required"> *</span>}
            </label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`select ${error ? 'select--error' : ''}`}
            >
                <option value="">Selecciona una opción</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && <span className="select-error-message">{error}</span>}
        </div>
    );
};

export default Select;
