import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import PlayerContextProvider from './context/PlayerContext.jsx'
import LikedContextProvider from './context/LikedContextProvider.jsx'
import PlaylistContextProvider from './context/PlaylistContextProvider.jsx'
import RecentContextProvider from './context/RecentContextProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <LikedContextProvider>
    <PlaylistContextProvider>
    <RecentContextProvider>
    <PlayerContextProvider>
      <App />
    </PlayerContextProvider>
    </RecentContextProvider>
    </PlaylistContextProvider>
    </LikedContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
