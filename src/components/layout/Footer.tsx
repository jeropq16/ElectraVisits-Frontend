import React from 'react';
import './Footer.css';
import Container from './Container';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <Container>
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="footer-company">Celsia</span>
                        <span className="footer-copyright">© {new Date().getFullYear()} - ElectraVisits</span>
                    </div>
                    <div className="footer-links">
                        <span className="footer-tagline">Energía que transforma vidas</span>
                    </div>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
