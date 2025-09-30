import { memo, useState, useMemo, useEffect } from 'react';

const seedTracks = [
  { id: 1, title: "Neon Skyline", artist: "Andy Shauf", durationSec: 227, favorite: true },
  { id: 2, title: "Motion Sickness", artist: "Phoebe Bridgers", durationSec: 241, favorite: false },
  { id: 3, title: "Seventeen", artist: "Sharon Van Etten", durationSec: 295, favorite: true },
  { id: 4, title: "The Wheel", artist: "SOHN", durationSec: 299, favorite: false },
  { id: 5, title: "Holocene", artist: "Bon Iver", durationSec: 305, favorite: false },
];

const TrackCard = memo(({ track }) => {
  console.log('TrackCard render ->', track.id, track.title);

  // just using for the side effect tracking of mounting / unmounting as each card disapears
  useEffect(() => {
    console.log('TrackCard mount ->', track.id);
    return () => console.log('TrackCard unmount ->', track.id);
  }, [track.id]);

  return (
    <>
      <h1>{track.title}</h1>
      <p>{String(track.favorite)}</p>
    </>
  );
});

const CardComponent = memo(({ tracks }) => {
  console.log('CardComponent render. track ids:', tracks.map(t => t.id));
  return (
    <>
      {tracks && tracks.map((track) => (
        <TrackCard key={track.id} track={track} />
      ))}
    </>
  );
});

const MemoizedSearch = () => {
  console.log('MemoizedSearch render');

  const [searchWord, setSearchWord] = useState('');

  const matchingTracks = useMemo(() => {
    console.log('matchingTracks recompute for query:', searchWord);
    const myTracks = seedTracks.filter((track) =>
      track.title.toLowerCase().includes(searchWord.toLowerCase())
    );
    return myTracks;
  }, [searchWord]);

  return (
    <>
      <input
        type='text'
        placeholder='Type Song Name To Search'
        value={searchWord}
        onChange={(e) => setSearchWord(e.target.value)}
      />

      {matchingTracks && <CardComponent tracks={matchingTracks} />}
    </>
  );
};

export default MemoizedSearch;
