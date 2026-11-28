import React, { useContext } from 'react';
import { PlayerContext } from '../context/PlayerContext';

// round button that appears over a chart or artist card and plays it without opening it.
// it ignores clicks while hidden, so tapping a card on a phone still opens the page
const CardPlayButton = ({ songs, name }) => {
    const { playWidthId } = useContext(PlayerContext);

    return (
        <button
            type="button"
            onClick={(e) => {
                e.stopPropagation();
                playWidthId(songs[0].id, songs);
            }}
            aria-label={`Play ${name}`}
            title={`Play ${name}`}
            className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full cursor-pointer opacity-0 pointer-events-none transition-opacity duration-300 group-hover:opacity-100 group-hover:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="50"
                height="50"
                fill="currentColor"
                className="text-[#a78bfa] bg-black rounded-full"
                viewBox="0 0 16 16"
                aria-hidden="true"
            >
                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M6.79 5.093A.5.5 0 0 0 6 5.5v5a.5.5 0 0 0 .79.407l3.5-2.5a.5.5 0 0 0 0-.814z" />
            </svg>
        </button>
    );
};

export default CardPlayButton;
