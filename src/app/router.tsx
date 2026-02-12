import { createBrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import PublicSchedulePage from '../pages/PublicSchedulePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import OpsDashboardPage from '../pages/OpsDashboardPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/',
                element: <PublicSchedulePage />,
            },
            {
                path: '/login',
                element: <LoginPage />,
            },
            {
                path: '/register',
                element: <RegisterPage />,
            },
            {
                path: '/ops',
                element: <OpsDashboardPage />,
            },
        ],
    },
]);
