import React from 'react';
import './Container.css';

interface ContainerProps {
    children: React.ReactNode;
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
}

const Container: React.FC<ContainerProps> = ({ children, maxWidth = 'lg' }) => {
    return <div className={`container container--${maxWidth}`}>{children}</div>;
};

export default Container;
