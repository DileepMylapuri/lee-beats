import React, { useContext } from 'react';
import { LikedContext } from '../context/LikedContext';
import HeartIcon from './HeartIcon';

const LikeButton = ({ song }) => {
    const { isLiked, toggleLike } = useContext(LikedContext);
    const liked = isLiked(song.id);
    const label = liked ? `Remove ${song.name} from Liked Songs` : `Save ${song.name} to Liked Songs`;

    return (
        <button
            type="button"
            onClick={(e) => {
                // keep the click from also playing the row underneath
                e.stopPropagation();
                toggleLike(song.id);
            }}
            aria-label={label}
            aria-pressed={liked}
            title={label}
            className={`shrink-0 p-2 cursor-pointer ${liked ? 'text-[#a78bfa]' : 'text-[#a7a7a7] hover:text-white'}`}
        >
            <HeartIcon filled={liked} />
        </button>
    );
};

export default LikeButton;
