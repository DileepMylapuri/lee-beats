import React from 'react';

const HeartIcon = ({ filled, className = 'w-4 h-4' }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M12 20.5S3 15 3 8.8C3 6 5.2 4 7.8 4c1.8 0 3.4 1 4.2 2.5C12.8 5 14.4 4 16.2 4 18.8 4 21 6 21 8.8c0 6.2-9 11.7-9 11.7Z" />
    </svg>
);

export default HeartIcon;
