import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const PlayerContext = createContext();

const nextRepeatMode = { off: 'all', all: 'one', one: 'off' };

// random order that begins with the current song, so every other song plays once after it
const shuffleFrom = (songs, first) => {
    const rest = songs.filter((song) => song.id !== first.id);
    for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    return [first, ...rest];
};

const PlayerContextProvider = (props) =>{

    const audioRef = useRef();
    // stays false until the listener picks something, so nothing plays on page load
    const hasStarted = useRef(false);

    // playlist: the songs as listed. queue: the order next / previous move through
    const [playlist, setPlaylist] = useState(songsData);
    const [queue, setQueue] = useState(songsData);
    const [track, setTrack] = useState(songsData[0]);
    const [playStatus, setPlayStatus] = useState(false);
    const [shuffle, setShuffle] = useState(false);
    const [repeat, setRepeat] = useState('off');
    const [volume, setVolume] = useState(1);
    const [muted, setMuted] = useState(false);
    // both in seconds
    const [time, setTime] = useState({ current: 0, total: 0 });

    const play = () =>{
        hasStarted.current = true;
        audioRef.current.play().catch((err) => console.error("Playback failed:", err));
    }

    const pause = () =>{
        audioRef.current.pause();
    }

    const startSong = (song) =>{
        hasStarted.current = true;
        if (song.id === track.id) {
            play();
        } else {
            setTrack(song);
        }
    }

    const playWidthId = (id, songs = songsData) =>{
        const song = songs.find((item) => item.id === id);
        if (!song) return;
        setPlaylist(songs);
        setQueue(shuffle ? shuffleFrom(songs, song) : songs);
        startSong(song);
    }

    // move forward (1) or backward (-1) through the queue
    const skip = (step) =>{
        const index = queue.findIndex((item) => item.id === track.id);
        const song = queue[(index + step + queue.length) % queue.length];
        if (song.id === track.id) audioRef.current.currentTime = 0;
        startSong(song);
    }

    const previous = () => skip(-1);
    const next = () => skip(1);

    // a song finished by itself (never called while repeating one song)
    const handleEnded = () =>{
        const isLast = queue[queue.length - 1].id === track.id;
        if (repeat === 'off' && isLast) return;
        next();
    }

    const toggleShuffle = () =>{
        setShuffle(!shuffle);
        setQueue(shuffle ? playlist : shuffleFrom(playlist, track));
    }

    const toggleRepeat = () => setRepeat(nextRepeatMode[repeat]);

    const changeVolume = (value) =>{
        setVolume(value);
        setMuted(false);
    }

    const toggleMute = () =>{
        if (volume === 0) {
            changeVolume(0.5);
        } else {
            setMuted(!muted);
        }
    }

    const updateTime = () =>{
        const audio = audioRef.current;
        setTime({ current: audio.currentTime, total: audio.duration || 0 });
    };

    const seekTo = (seconds) => {
        const audio = audioRef.current;
        if (!audio.duration) return;

        audio.currentTime = seconds;
        updateTime();
    };

    useEffect(() => {
        if (!hasStarted.current) return;
        audioRef.current.play().catch((err) => console.error("Playback failed:", err));
    }, [track]);

    useEffect(() => {
        audioRef.current.volume = volume;
        audioRef.current.muted = muted;
    }, [volume, muted]);


    const contextValue = {
        audioRef,
        track,
        playStatus,setPlayStatus,
        time,updateTime,
        play,pause,
        playWidthId,
        previous,next,
        handleEnded,
        seekTo,
        shuffle,toggleShuffle,
        repeat,toggleRepeat,
        volume,muted,changeVolume,toggleMute
    }

    return(
        <PlayerContext.Provider value={contextValue} >
            {props.children}
        </PlayerContext.Provider>
    )
}
export default PlayerContextProvider;
