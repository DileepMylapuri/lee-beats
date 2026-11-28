import { useContext, useEffect } from 'react';
import { PlayerContext } from '../context/PlayerContext';

// shows the song on the lock screen / notification area and answers its buttons
// and the media keys on a keyboard or headset (Media Session API)
export const useMediaControls = () => {
    const { track, playStatus, time, play, pause, previous, next, seekTo } = useContext(PlayerContext);
    const session = navigator.mediaSession; // missing in some older browsers

    useEffect(() => {
        if (!session) return;
        session.metadata = new window.MediaMetadata({
            title: track.name,
            artist: track.artist,
            album: track.album,
            artwork: [{ src: new URL(track.image, window.location.href).href }],
        });
    }, [session, track]);

    // registered after every render so the buttons always act on the current queue
    useEffect(() => {
        if (!session) return;
        const actions = {
            play,
            pause,
            previoustrack: previous,
            nexttrack: next,
            seekto: (details) => seekTo(details.seekTime),
        };
        Object.entries(actions).forEach(([action, handler]) => {
            try {
                session.setActionHandler(action, handler);
            } catch {
                // this browser does not offer that button
            }
        });
    });

    useEffect(() => {
        if (session) session.playbackState = playStatus ? 'playing' : 'paused';
    }, [session, playStatus]);

    // progress bar on the lock screen
    useEffect(() => {
        if (!session?.setPositionState || !time.total) return;
        session.setPositionState({
            duration: time.total,
            position: Math.min(time.current, time.total),
        });
    }, [session, time]);
};
