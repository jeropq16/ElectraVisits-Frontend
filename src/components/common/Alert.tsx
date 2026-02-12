import React from 'react';
import './Alert.css';

interface AlertProps {
    type: 'success' | 'error' | 'info' | 'warning';
    message: string;
    onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
    return (
        <div className={`alert alert--${type}`}>
            <span className="alert-message">{message}</span>
            {onClose && (
                <button className="alert-close" onClick={onClose}>
                    ×
                </button>
            )}
        </div>
    );
};

export default Alert;
