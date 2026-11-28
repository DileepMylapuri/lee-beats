import React, { useContext, useState } from 'react'
// import { songsData } from '../assets/assets'
import { assets } from '../assets/assets'
import { PlayerContext } from '../context/PlayerContext';
import LikeButton from './LikeButton';

const formatTime = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

const repeatLabels = { off: 'Repeat is off', all: 'Repeating playlist', one: 'Repeating this song' };

// paints the white icon in the current text colour, so it can change colour when switched on
const Icon = ({ src }) => (
    <span
        className='block w-4 h-4 bg-current'
        style={{ mask: `url("${src}") center / contain no-repeat` }}
    />
);

const ToggleButton = ({ icon, label, active, onClick, badge }) => (
    <button
        type='button'
        onClick={onClick}
        aria-label={label}
        aria-pressed={active}
        title={label}
        className={`relative p-1 cursor-pointer ${active ? 'text-[#a78bfa]' : 'text-white'}`}
    >
        <Icon src={icon} />
        {badge && <span className='absolute -top-1 -right-1 text-[10px] font-bold leading-none'>{badge}</span>}
        {active && <span className='absolute left-1/2 -bottom-1 w-1 h-1 -translate-x-1/2 rounded-full bg-current' />}
    </button>
);

const ControlButton = ({ icon, label, onClick }) => (
    <button type='button' onClick={onClick} aria-label={label} title={label} className='p-1 cursor-pointer'>
        <img className='w-4' src={icon} alt="" />
    </button>
);

// filled part of a slider, as a CSS variable read by .slider in index.css
const fill = (value, max) => ({ '--fill': `${max ? (value / max) * 100 : 0}%` });

const Player = () => {

    const {track, playStatus, play, pause, time, previous, next, seekTo,
        shuffle, toggleShuffle, repeat, toggleRepeat,
        volume, muted, changeVolume, toggleMute} = useContext(PlayerContext);

    // position under the finger while the progress bar is being dragged
    const [dragTime, setDragTime] = useState(null);
    const shownTime = dragTime ?? time.current;
    const shownVolume = muted ? 0 : volume;

    const finishDrag = (e) => {
        if (dragTime === null) return;
        seekTo(Number(e.currentTarget.value));
        setDragTime(null);
    };

  return (
    <div className='shrink-0 py-2 bg-black flex flex-col md:flex-row items-center gap-2 md:gap-4 text-white px-4'>
        <div className='flex items-center gap-3 w-full min-w-0 md:w-56 md:shrink-0'>
            <img className='w-12 h-12 object-cover rounded' src={track.image} alt="" />
            <div className='min-w-0'>
                <p className='truncate'>{track.name}</p>
                <p className='truncate text-sm text-[#a7a7a7]'>{track.artist}</p>
            </div>
            <LikeButton song={track} />
        </div>
        <div className='w-full flex flex-col items-center gap-1 md:flex-1'>
            <div className='flex items-center gap-3'>
                <ToggleButton icon={assets.shuffle_icon} label={shuffle ? 'Shuffle is on' : 'Shuffle is off'} active={shuffle} onClick={toggleShuffle} />
                <ControlButton icon={assets.prev_icon} label='Previous' onClick={previous} />

                {playStatus
                ? <ControlButton icon={assets.pause_icon} label='Pause' onClick={pause} />
                : <ControlButton icon={assets.play_icon} label='Play' onClick={play} /> }

                <ControlButton icon={assets.next_icon} label='Next' onClick={next} />
                <ToggleButton icon={assets.loop_icon} label={repeatLabels[repeat]} active={repeat !== 'off'} badge={repeat === 'one' ? '1' : null} onClick={toggleRepeat} />
            </div>
            <div className='w-full max-w-[600px] flex items-center gap-3 text-sm'>
                <p className='w-10 text-right'>{formatTime(shownTime)}</p>
                <input
                    type='range'
                    aria-label='Song position'
                    className='slider flex-1 min-w-0'
                    min={0}
                    max={Math.floor(time.total)}
                    step={1}
                    value={Math.floor(shownTime)}
                    style={fill(shownTime, time.total)}
                    onChange={(e) => setDragTime(Number(e.target.value))}
                    onPointerUp={finishDrag}
                    onPointerCancel={finishDrag}
                    onKeyUp={finishDrag}
                    onBlur={finishDrag}
                />
                <p className='w-10'>{formatTime(time.total)}</p>
            </div>
        </div>
        <div className='hidden md:flex items-center justify-end gap-2 shrink-0 lg:w-56'>
            <button type='button' onClick={toggleMute} aria-label={shownVolume === 0 ? 'Unmute' : 'Mute'} title={shownVolume === 0 ? 'Unmute' : 'Mute'} className='relative p-1 cursor-pointer'>
                <img className={`w-4 ${shownVolume === 0 ? 'opacity-40' : ''}`} src={assets.volume_icon} alt="" />
                {shownVolume === 0 && <span className='absolute left-1/2 top-1/2 w-5 h-0.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white' />}
            </button>
            <input
                type='range'
                aria-label='Volume'
                className='slider w-24'
                min={0}
                max={1}
                step={0.01}
                value={shownVolume}
                style={fill(shownVolume, 1)}
                onChange={(e) => changeVolume(Number(e.target.value))}
            />
        </div>
    </div>
  )
}

export default Player
