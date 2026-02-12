import React from 'react';
import Container from '../components/layout/Container';
import ScheduleForm from '../components/schedule/ScheduleForm';
import './PublicSchedulePage.css';

const PublicSchedulePage: React.FC = () => {
    return (
        <div className="public-schedule-page">
            <Container maxWidth="md">
                <ScheduleForm />
            </Container>
        </div>
    );
};

export default PublicSchedulePage;
