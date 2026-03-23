"use client";

import { useEffect, useState } from "react";
import { getTracks } from "@/services/musicService";
import TrackCard from "@/components/TrackCard";
import Loading from "@/components/Loading";

const POPULAR_ARTISTS = [
  // 華語
  "周杰倫", "陳奕迅", "蔡依林", "五月天", "鄧紫棋",
  // 西洋
  "Taylor Swift", "Ed Sheeran", "Dua Lipa", "Bruno Mars", "The Weeknd", "Ariana Grande",
  // 日語
  "Yoasobi", "Kenshi Yonezu", "LiSA", "One Ok Rock", "Vaundy",
  // 韓語
  "BTS", "BLACKPINK", "NewJeans", "IVE", "IU", "Twice"
];

const getRandomArtist = () => {
  const randomIndex = Math.floor(Math.random() * POPULAR_ARTISTS.length);
  return POPULAR_ARTISTS[randomIndex];
};

export default function Home() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const fetchSongs = (keyword) => {
    setLoading(true);
    getTracks(keyword)
      .then(data => setTracks(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const initialArtist = getRandomArtist();
    setSearchTerm(""); // Keep input empty but fetch random
    fetchSongs(initialArtist);
    setIsFirstLoad(false);
  }, []);


  const handleSearch = (e) => {
    e.preventDefault();
    fetchSongs(searchTerm);
  };

  if (loading) return <Loading />;

  return (
    <main className="container">
      <div style={{ marginTop: '4rem' }}>
        <h1 className="text-center font-outfit mb-12" style={{ fontSize: '4rem', fontWeight: 800, color: '#fff' }}>
          <span style={{
            background: 'linear-gradient(135deg, #ffffff, #a1a1aa)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginRight: '12px'
          }}>Find Your</span>
          <span className="animate-pulse" style={{ 
            color: '#ff0080', 
            WebkitTextFillColor: '#ff0080',
            textShadow: '0 0 30px rgba(255, 0, 128, 0.6)',
            display: 'inline-block'
          }}>
            Favorite Sound
          </span>
        </h1>
        
        <form onSubmit={handleSearch} className="search-container">
          <div className="search-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search artists, songs, genres..."
            className="search-input"
          />
          <button type="submit" className="search-button">
            Explore
          </button>
        </form>


        <div className="mb-8 flex items-center gap-2 px-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
          <span className="text-sm font-medium tracking-widest text-white/40 uppercase">
            Curated For You
          </span>
        </div>

        <div className="track-list">
          {tracks.map(t => (
            <TrackCard key={t.id} track={t} />
          ))}
        </div>
      </div>
    </main>
  );
}