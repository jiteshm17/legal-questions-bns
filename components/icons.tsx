
import React from 'react';

export const LoadingSpinner: React.FC<{className?: string}> = ({ className }) => (
    <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const TrophyIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M17.625 3.375C16.89 2.531 15.73 2 14.5 2h-5C8.27 2 7.11 2.531 6.375 3.375S5 5.27 5 6.5v1.417c0 .21.065.416.188.583l2.25 3c.188.25.281.563.281.875v3.125a.375.375 0 00.375.375h5.812a.375.375 0 00.375-.375v-3.125c0-.312.094-.625.281-.875l2.25-3c.123-.167.188-.373.188-.583V6.5c0-1.23-.531-2.39-1.275-3.125zM12 18.5a.75.75 0 000-1.5h-1.5a2 2 0 01-2-2V13h7v2a2 2 0 01-2 2H12zM7.5 7h9V6.5a1.5 1.5 0 00-1.5-1.5h-6A1.5 1.5 0 007.5 6.5V7z" clipRule="evenodd" />
        <path d="M14 20v2h-4v-2h4z" />
    </svg>
);
