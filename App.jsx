import React, { useState, useEffect } from 'react';

// Color Constants
const COLORS = {
    PRIMARY: '#007bff',
    SECONDARY: '#6c757d',
    SUCCESS: '#28a745',
};

// Default Questions
const DEFAULT_QUESTIONS = [
    'What is your name?',
    'How can we assist you today?',
];

// System Prompt
const SYSTEM_PROMPT = 'Welcome to the AI automation system!';

// Logo Component
const Logo = () => <h1 style={{ color: COLORS.PRIMARY }}>MyApp</h1>;

// Badge Component
const Badge = ({ text }) => <span style={{ backgroundColor: COLORS.SUCCESS }}>{text}</span>;

// Button Component
const Btn = ({ children, onClick }) => <button onClick={onClick}>{children}</button>;

// Card Component
const Card = ({ children }) => <div style={{ padding: '20px', border: '1px solid #ccc' }}>{children}</div>;

// useVoice Hook
const useVoice = () => {
    const [isListening, setIsListening] = useState(false);

    const startListening = () => setIsListening(true);
    const stopListening = () => setIsListening(false);

    return { isListening, startListening, stopListening };
};

// OnboardingScreen Component
const OnboardingScreen = () => <div>Please complete the onboarding steps.</div>;

// AssessmentChat Component
const AssessmentChat = () => <div>Chat with our assistant.</div>;

// Dashboard Component
const Dashboard = () => <div>Dashboard Content</div>;

// Main App Component
const App = () => {
    const [currentScreen, setCurrentScreen] = useState('onboarding');

    return (
        <div>
            <Logo />
            {currentScreen === 'onboarding' && <OnboardingScreen />}
            {currentScreen === 'assessment' && <AssessmentChat />}
            {currentScreen === 'dashboard' && <Dashboard />}
            <Btn onClick={() => setCurrentScreen('assessment')}>Go to Assessment</Btn>
            <Btn onClick={() => setCurrentScreen('dashboard')}>Go to Dashboard</Btn>
            <Badge text="New User" />
        </div>
    );
};

export default App;
