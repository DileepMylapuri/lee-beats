import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { albumsData, artistData, songsData } from '../assets/assets';
import SongList from './SongList';
import ArtistAlbum from './ArtistAlbum';
import AlbumItem from './AlbumItem';
import { search, songText, toWords } from './searchSongs';

const SearchResults = () => {
    const [params] = useSearchParams();
    const query = params.get('q') ?? '';
    const words = toWords(query);

    if (words.length === 0) {
        return <p className="mt-6 text-[#a7a7a7]">Search for a song, movie, artist or playlist.</p>;
    }

    const songs = search(songsData, words, songText);
    const artists = search(artistData, words, (artist) => artist.name);
    const playlists = search(albumsData, words, (playlist) => playlist.name);

    if (!songs.length && !artists.length && !playlists.length) {
        return (
            <div className="mt-16 text-center">
                <h2 className="text-2xl font-bold break-words">No results found for “{query}”</h2>
                <p className="mt-2 text-[#a7a7a7]">Check the spelling, or try a different word.</p>
            </div>
        );
    }

    return (
        <div className="pb-4">
            {songs.length > 0 && (
                <section>
                    <h1 className="mt-2 -mb-6 font-bold text-2xl">Songs</h1>
                    <SongList songs={songs} />
                </section>
            )}

            {artists.length > 0 && (
                <section>
                    <h1 className="my-5 font-bold text-2xl">Artists</h1>
                    <div className="flex overflow-auto">
                        {artists.map((item) => (
                            <ArtistAlbum key={item.id} name={item.name} desc={item.desc} id={item.id} image={item.img} />
                        ))}
                    </div>
                </section>
            )}

            {playlists.length > 0 && (
                <section>
                    <h1 className="my-5 font-bold text-2xl">Playlists</h1>
                    <div className="flex overflow-auto">
                        {playlists.map((item) => (
                            <AlbumItem key={item.id} name={item.name} desc={item.desc} id={item.id} image={item.image} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default SearchResults;
