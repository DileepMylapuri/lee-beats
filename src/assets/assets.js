// Demo data. The tracks and artwork are generated, so they are free to publish.
import bell_icon from './bell.png'
import home_icon from './home.png'
import like_icon from './like.png'
import loop_icon from './loop.png'
import mic_icon from './mic.png'
import next_icon from './next.png'
import play_icon from './play.png'
import pause_icon from './pause.png'
import plays_icon from './plays.png'
import prev_icon from './prev.png'
import search_icon from './search.png'
import shuffle_icon from './shuffle.png'
import speaker_icon from './speaker.png'
import stack_icon from './stack.png'
import zoom_icon from './zoom.png'
import plus_icon from './plus.png'
import arrow_icon from './arrow.png'
import mini_player_icon from './mini-player.png'
import queue_icon from './queue.png'
import volume_icon from './volume.png'
import arrow_right from './right_arrow.png'
import arrow_left from './left_arrow.png'
import clock_icon from './clock_icon.png'
import topPicksCover from './covers/top-picks.svg'
import chillOutCover from './covers/chill-out.svg'
import highEnergyCover from './covers/high-energy.svg'
import deepFocusCover from './covers/deep-focus.svg'
import nightDriveCover from './covers/night-drive.svg'
import freshFindsCover from './covers/fresh-finds.svg'
import neonHarborCover from './covers/neon-harbor.svg'
import violetEchoCover from './covers/violet-echo.svg'
import paperCometCover from './covers/paper-comet.svg'
import amberDriftCover from './covers/amber-drift.svg'
import harborNightsCover from './covers/harbor-nights.svg'
import afterglowCover from './covers/afterglow.svg'
import openSkyCover from './covers/open-sky.svg'
import lowTideCover from './covers/low-tide.svg'
import cityLights from './songs/city-lights.wav'
import slowOrbit from './songs/slow-orbit.wav'
import kiteWeather from './songs/kite-weather.wav'
import honeyStatic from './songs/honey-static.wav'
import blueSignal from './songs/blue-signal.wav'
import glassGarden from './songs/glass-garden.wav'
import fastLaneHome from './songs/fast-lane-home.wav'
import rainOnTape from './songs/rain-on-tape.wav'
import midnightFerry from './songs/midnight-ferry.wav'
import paperPlanesUp from './songs/paper-planes-up.wav'
import softFocus from './songs/soft-focus.wav'
import violetHour from './songs/violet-hour.wav'

export const assets = {
    bell_icon,
    home_icon,
    like_icon,
    loop_icon,
    mic_icon,
    next_icon,
    play_icon,
    pause_icon,
    plays_icon,
    prev_icon,
    search_icon,
    shuffle_icon,
    speaker_icon,
    stack_icon,
    zoom_icon,
    plus_icon,
    arrow_icon,
    mini_player_icon,
    queue_icon,
    volume_icon,
    arrow_right,
    arrow_left,
    clock_icon,
    logo: '/logo.svg'
}

export const albumsData = [
    { id: 0, name: "Top Picks", image: topPicksCover, desc: "A little of everything", bgColor: "#4c1d95", songIds: [0, 1, 2, 3, 4, 5] },
    { id: 1, name: "Chill Out", image: chillOutCover, desc: "Slow tracks to unwind with", bgColor: "#0f766e", songIds: [1, 5, 7, 8] },
    { id: 2, name: "High Energy", image: highEnergyCover, desc: "Upbeat tracks to get moving", bgColor: "#b45309", songIds: [0, 2, 6, 9] },
    { id: 3, name: "Deep Focus", image: deepFocusCover, desc: "Steady loops for work and study", bgColor: "#1e293b", songIds: [3, 4, 10, 11] },
    { id: 4, name: "Night Drive", image: nightDriveCover, desc: "For the road after dark", bgColor: "#155e75", songIds: [8, 0, 11, 4, 1] },
    { id: 5, name: "Fresh Finds", image: freshFindsCover, desc: "The newest demo tracks", bgColor: "#831843", songIds: [11, 10, 9, 8, 7] },
]

export const artistData = [
    { id: 0, name: "Neon Harbor", img: neonHarborCover, desc: "Bright synth tunes with a steady pulse", bgColor: "#b45309" },
    { id: 1, name: "Violet Echo", img: violetEchoCover, desc: "Slow and dreamy evening melodies", bgColor: "#1e293b" },
    { id: 2, name: "Paper Comet", img: paperCometCover, desc: "Light, upbeat tracks for busy days", bgColor: "#155e75" },
    { id: 3, name: "Amber Drift", img: amberDriftCover, desc: "Warm loops for quiet focus", bgColor: "#831843" },
]

export const songsData = [
    { id: 0, name: "City Lights", artist: "Neon Harbor", album: "Harbor Nights", singers: '', language: '', mood: "Energy", image: harborNightsCover, file: cityLights, desc: "Energy track by Neon Harbor", duration: "0:24" },
    { id: 1, name: "Slow Orbit", artist: "Violet Echo", album: "Afterglow", singers: '', language: '', mood: "Chill", image: afterglowCover, file: slowOrbit, desc: "Chill track by Violet Echo", duration: "0:24" },
    { id: 2, name: "Kite Weather", artist: "Paper Comet", album: "Open Sky", singers: '', language: '', mood: "Energy", image: openSkyCover, file: kiteWeather, desc: "Energy track by Paper Comet", duration: "0:24" },
    { id: 3, name: "Honey Static", artist: "Amber Drift", album: "Low Tide", singers: '', language: '', mood: "Focus", image: lowTideCover, file: honeyStatic, desc: "Focus track by Amber Drift", duration: "0:24" },
    { id: 4, name: "Blue Signal", artist: "Neon Harbor", album: "Harbor Nights", singers: '', language: '', mood: "Focus", image: harborNightsCover, file: blueSignal, desc: "Focus track by Neon Harbor", duration: "0:24" },
    { id: 5, name: "Glass Garden", artist: "Violet Echo", album: "Afterglow", singers: '', language: '', mood: "Chill", image: afterglowCover, file: glassGarden, desc: "Chill track by Violet Echo", duration: "0:24" },
    { id: 6, name: "Fast Lane Home", artist: "Paper Comet", album: "Open Sky", singers: '', language: '', mood: "Energy", image: openSkyCover, file: fastLaneHome, desc: "Energy track by Paper Comet", duration: "0:24" },
    { id: 7, name: "Rain on Tape", artist: "Amber Drift", album: "Low Tide", singers: '', language: '', mood: "Chill", image: lowTideCover, file: rainOnTape, desc: "Chill track by Amber Drift", duration: "0:24" },
    { id: 8, name: "Midnight Ferry", artist: "Neon Harbor", album: "Harbor Nights", singers: '', language: '', mood: "Chill", image: harborNightsCover, file: midnightFerry, desc: "Chill track by Neon Harbor", duration: "0:24" },
    { id: 9, name: "Paper Planes Up", artist: "Paper Comet", album: "Open Sky", singers: '', language: '', mood: "Energy", image: openSkyCover, file: paperPlanesUp, desc: "Energy track by Paper Comet", duration: "0:24" },
    { id: 10, name: "Soft Focus", artist: "Amber Drift", album: "Low Tide", singers: '', language: '', mood: "Focus", image: lowTideCover, file: softFocus, desc: "Focus track by Amber Drift", duration: "0:24" },
    { id: 11, name: "Violet Hour", artist: "Violet Echo", album: "Afterglow", singers: '', language: '', mood: "Focus", image: afterglowCover, file: violetHour, desc: "Focus track by Violet Echo", duration: "0:24" },
]
