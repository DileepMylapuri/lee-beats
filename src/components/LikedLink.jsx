import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LikedContext } from '../context/LikedContext';
import HeartIcon from './HeartIcon';

// shortcut to the Liked Songs page, used in the sidebar and on the phone home page
const LikedLink = ({ className = '' }) => {
    const { likes } = useContext(LikedContext);
    const navigate = useNavigate();

    return (
        <button
            type="button"
            onClick={() => navigate('/liked')}
            className={`w-full items-center gap-3 p-2 rounded text-left cursor-pointer hover:bg-[#ffffff26] ${className}`}
        >
            <span className="w-10 h-10 shrink-0 rounded flex items-center justify-center bg-linear-to-br from-[#450af5] to-[#c4efd9]">
                <HeartIcon filled className="w-5 h-5 text-white" />
            </span>
            <span>
                <span className="block text-sm font-medium">Liked Songs</span>
                <span className="block text-xs text-[#a7a7a7]">{likes.length} {likes.length === 1 ? 'song' : 'songs'}</span>
            </span>
        </button>
    );
};

export default LikedLink;
