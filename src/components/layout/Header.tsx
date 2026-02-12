import React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAuthenticated, clearSession, getRefreshToken } from '../../utils/storage';
import { logout } from '../../services/auth';
import logo from '../../assets/images/logo.png';
import './Header.css';

const Header: React.FC = () => {
    const navigate = useNavigate();
    const [userIsAuthenticated, setUserIsAuthenticated] = useState(isAuthenticated());

    // Actualiza el estado si cambia la sesión
    useEffect(() => {
        setUserIsAuthenticated(isAuthenticated());
    }, []);

    const handleLogout = async () => {
        try {
            const refreshToken = getRefreshToken();
            if (refreshToken) {
                await logout(refreshToken);
            } else {
                clearSession();
            }
            navigate('/login');
        } catch (error) {
            console.error('Error en logout:', error);
            clearSession();
            navigate('/login');
        }
    };

    return (
        <>
            <header className="header">
                <div className="header-container">
                    <div className="header-left">
                        <div className="header-brand" onClick={() => navigate('/')}> 
                            <img src={logo} alt="Celsia Logo" className="header-logo" />
                            <span className="header-slogan">La energia que quieres</span>
                        </div>
                    </div>

                    <div className="header-center">
                        <div className="header-app-title" onClick={() => navigate('/')}> 
                            ElectraVisits
                        </div>
                    </div>

                    <div className="header-right">
                        {userIsAuthenticated ? (
                            <>
                                <div className="header-action-text" onClick={() => navigate('/ops')}>
                                    Panel Operaciones
                                </div>
                                <div className="header-action-text logout logout-desktop" onClick={handleLogout}>
                                    Salir
                                </div>
                            </>
                        ) : (
                            <div className="header-action-text" onClick={() => navigate('/login')}>
                                Iniciar Sesión
                            </div>
                        )}
                    </div>
                </div>
            </header>
            {/* Botón flotante de logout solo en mobile */}
            {userIsAuthenticated && (
                <button className="logout-mobile-btn" onClick={handleLogout}>
                    Salir
                </button>
            )}
        </>
    );
};

export default Header;
