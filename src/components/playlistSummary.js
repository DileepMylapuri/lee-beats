// "12 Songs, about 52 min" worked out from the songs themselves
export const playlistSummary = (songs) => {
    const seconds = songs.reduce((total, song) => {
        const [min, sec] = song.duration.split(':').map(Number);
        return total + min * 60 + sec;
    }, 0);
    const minutes = Math.round(seconds / 60);
    const length = minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} hr ${minutes % 60} min`;

    return {
        count: `${songs.length} ${songs.length === 1 ? 'Song' : 'Songs'}`,
        length: `about ${length}`,
    };
};
