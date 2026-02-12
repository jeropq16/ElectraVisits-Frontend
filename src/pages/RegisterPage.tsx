import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '../components/layout/Container';
import TextInput from '../components/common/TextInput';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';
import Loader from '../components/common/Loader';
import { register } from '../services/auth';
import { isValidPassword } from '../utils/validators';
import axios from 'axios';
import logo from '../assets/images/logo.png';
import './LoginPage.css'; 

const RegisterPage: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleBack = () => {
        navigate('/login');
    };

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!isValidPassword(password)) {
            newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
        }

        if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        if (!validate()) {
            return;
        }

        setLoading(true);

        try {
            await register({ email, password });
            setSuccessMessage('¡Cuenta creada con éxito! Redirigiendo...');
            setTimeout(() => {
                navigate('/ops');
            }, 2000);
        } catch (error: unknown) {
            console.error('Error en registro:', error);
            let message = 'Error al crear la cuenta. Intenta nuevamente.';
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
                        ← Volver al login
                    </button>

                    <div className="login-header">
                        <img src={logo} alt="Celsia Logo" className="login-logo" />
                        <h2 className="login-title">Crear Cuenta</h2>
                        <p className="login-subtitle">Únete al Panel de Operaciones</p>
                    </div>

                    {errorMessage && (
                        <Alert type="error" message={errorMessage} onClose={() => setErrorMessage('')} />
                    )}

                    {successMessage && (
                        <Alert type="success" message={successMessage} />
                    )}

                    <form onSubmit={handleSubmit} className="login-form">
                        <TextInput
                            label="Email"
                            type="email"
                            value={email}
                            onChange={setEmail}
                            placeholder="tu@email.com"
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

                        <TextInput
                            label="Confirmar Contraseña"
                            type="password"
                            value={confirmPassword}
                            onChange={setConfirmPassword}
                            placeholder="••••••"
                            error={errors.confirmPassword}
                            required
                        />

                        <Button type="submit" variant="primary" fullWidth disabled={loading}>
                            {loading ? 'Creando cuenta...' : 'Registrarse'}
                        </Button>
                    </form>

                    {loading && <Loader message="Procesando registro..." />}

                    <div className="login-footer">
                        <p className="login-info">
                            ¿Ya tienes una cuenta? <span className="auth-link" onClick={() => navigate('/login')}>Inicia sesión aquí</span>
                        </p>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default RegisterPage;
