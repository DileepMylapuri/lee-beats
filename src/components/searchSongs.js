// ignore capitals and punctuation, so "a.r. rahman" finds "AR Rahman"
export const toWords = (text) => text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);

// every typed word has to appear somewhere in the item's text
export const search = (items, words, textOf) =>
    items.filter((item) => {
        const text = toWords(textOf(item)).join(' ');
        return words.every((word) => text.includes(word));
    });

export const songText = (song) => `${song.name} ${song.artist} ${song.album}`;
