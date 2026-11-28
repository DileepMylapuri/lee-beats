import { useContext, useEffect } from 'react';
import { PlayerContext } from '../context/PlayerContext';

// places where the space bar already has its own job: typing, or pressing a focused button
const usesSpace = 'input:not([type="range"]), textarea, select, button, a[href], [contenteditable="true"]';

// space bar plays and pauses from anywhere in the app
export const useSpacebar = () => {
    const { playStatus, play, pause } = useContext(PlayerContext);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.code !== 'Space' || e.ctrlKey || e.altKey || e.metaKey) return;
            if (e.target.closest?.(usesSpace)) return;

            e.preventDefault(); // stops the page from scrolling
            if (e.repeat) return;
            if (playStatus) pause();
            else play();
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    });

    useEffect(() => {
        // a mouse click or tap leaves the button focused, and the next space would press it again.
        // detail is 0 for keyboard presses, so people using Tab keep their focus
        const releaseButton = (e) => {
            if (e.detail > 0) e.target.closest?.('button')?.blur();
        };

        window.addEventListener('click', releaseButton, true);
        return () => window.removeEventListener('click', releaseButton, true);
    }, []);
};
