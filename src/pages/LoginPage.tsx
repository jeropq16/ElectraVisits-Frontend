// Página de Login

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '../components/layout/Container';
import TextInput from '../components/common/TextInput';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';
import Loader from '../components/common/Loader';
import { login } from '../services/auth';
import { isValidPassword } from '../utils/validators';
import axios from 'axios';
import logo from '../assets/images/logo.png';
import './LoginPage.css';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleBack = () => {
        navigate('/');
    };

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!isValidPassword(password)) {
            newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');

        if (!validate()) {
            return;
        }

        setLoading(true);

        try {
            await login({ email, password });
            navigate('/ops');
        } catch (error: unknown) {
            console.error('Error en login:', error);
            let message = 'Email o contraseña incorrectos';
            if (axios.isAxiosError(error)) {
                message = error.response?.data?.message || message;
            }
            setErrorMessage(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <Container maxWidth="sm">
                <div className="login-card">
                    <button className="back-button" onClick={handleBack}>
                        ← Volver
                    </button>
                    <div className="login-header">
                        <img src={logo} alt="Celsia Logo" className="login-logo" />
                        <h2 className="login-title">Iniciar Sesión</h2>
                        <p className="login-subtitle">Panel de Operaciones</p>
                    </div>

                    {errorMessage && (
                        <Alert type="error" message={errorMessage} onClose={() => setErrorMessage('')} />
                    )}

                    <form onSubmit={handleSubmit} className="login-form">
                        <TextInput
                            label="Email"
                            type="email"
                            value={email}
                            onChange={setEmail}
                            placeholder="admin@test.com"
                            error={errors.email}
                            required
                        />

                        <TextInput
                            label="Contraseña"
                            type="password"
                            value={password}
                            onChange={setPassword}
                            placeholder="••••••"
                            error={errors.password}
                            required
                        />

                        <Button type="submit" variant="primary" fullWidth disabled={loading}>
                            {loading ? 'Ingresando...' : 'Ingresar'}
                        </Button>
                    </form>

                    {loading && <Loader message="Iniciando sesión..." />}

                    <div className="login-footer">
                        <p className="login-info">
                            ¿No tienes cuenta? <span className="auth-link" onClick={() => navigate('/register')}>Regístrate aquí</span>
                        </p>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default LoginPage;
