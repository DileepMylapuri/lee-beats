import { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";
import { RecentContext } from "../context/RecentContext";
import Display from "./Display"
import Player from "./Player"
import Sidebar from "./Sidebar"
import { useSpacebar } from "./useSpacebar"
import { useMediaControls } from "./useMediaControls"

const HomeDisplay = () => {

const {audioRef, track, setPlayStatus, updateTime, handleEnded, repeat} = useContext(PlayerContext);
const {addRecent} = useContext(RecentContext);
useSpacebar();
useMediaControls();

  return (
    <div className='h-full flex flex-col bg-black'>
      <div className='flex-1 min-h-0 flex'>
        <Sidebar />
        <Display />
      </div>
      <Player />
      <audio
        ref={audioRef}
        src={track.file}
        preload='auto'
        onPlay={() => setPlayStatus(true)}
        onPause={() => setPlayStatus(false)}
        // fires only once sound actually starts, so failed plays are not recorded
        onPlaying={() => addRecent(track.id)}
        loop={repeat === 'one'}
        onEmptied={updateTime}
        onLoadedMetadata={updateTime}
        onTimeUpdate={updateTime}
        onEnded={handleEnded}
      ></audio>
    </div>
  )
}

export default HomeDisplay
