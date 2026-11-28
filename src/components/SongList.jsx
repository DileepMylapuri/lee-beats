import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { PlayerContext } from '../context/PlayerContext';
import LikeButton from './LikeButton';

const columns = 'grid grid-cols-[minmax(0,1fr)_2rem_3rem] sm:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_2rem_3rem] gap-2';

// with a Date Added column, for lists that know when each song was added
const datedColumns = 'grid grid-cols-[minmax(0,1fr)_2rem_3rem] sm:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)_2rem_3rem] gap-2';

// dated table with one more column for the remove button (your own playlists)
const removableColumns = 'grid grid-cols-[minmax(0,1fr)_2rem_3rem_2rem] sm:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)_2rem_3rem_2rem] gap-2';

// Track table shared by the chart, artist, search, liked and playlist pages
const SongList = ({ songs, roundImages, dateAdded, onRemove }) => {
    const { playWidthId, track } = useContext(PlayerContext);
    let grid = dateAdded ? datedColumns : columns;
    if (onRemove) grid = removableColumns;

    return (
        <>
            <div className={`${grid} mt-10 mb-4 pl-2 text-[#a7a7a7]`}>
                <p><b className="mr-4 ">#</b>Title</p>
                <p className="hidden sm:block">Album</p>
                {dateAdded && <p className="hidden sm:block">Date Added</p>}
                <span />
                <img className="m-auto w-4" src={assets.clock_icon} alt="clock_icon" />
                {onRemove && <span />}
            </div>
            <hr />
            {songs.map((item, index) => (
                <div
                    onClick={() => playWidthId(item.id, songs)}
                    key={item.id}
                    className={`${grid} items-center p-2 text-[#a7a7a7] hover:bg-[#ffffff2b] cursor-pointer`}
                >
                    <div className="flex items-center min-w-0">
                        <b className="mr-4 w-5 shrink-0">{index + 1}</b>
                        <img className={`w-10 h-10 mr-3 shrink-0 object-cover ${roundImages ? 'rounded-full' : ''}`} src={item.image} alt="" />
                        <div className="min-w-0">
                            <p className={`truncate font-semibold ${track.id === item.id ? 'text-[#a78bfa]' : 'text-white'}`}>{item.name}</p>
                            <p className="truncate text-sm sm:hidden">{item.album}</p>
                        </div>
                    </div>
                    <p className="text-[15px] truncate hidden sm:block">{item.album}</p>
                    {dateAdded && <p className="text-[15px] hidden sm:block">{dateAdded(item)}</p>}
                    <LikeButton song={item} />
                    <p className="text-[15px] text-center">{item.duration}</p>
                    {onRemove && <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onRemove(item);
                        }}
                        aria-label={`Remove ${item.name} from this playlist`}
                        title="Remove from this playlist"
                        className="text-2xl leading-none cursor-pointer hover:text-white"
                    >×</button>}
                </div>
            ))}
        </>
    );
};

export default SongList;
