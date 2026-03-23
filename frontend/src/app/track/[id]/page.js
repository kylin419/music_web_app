"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getTrack } from "@/services/musicService";
import Loading from "@/components/Loading";
import Link from "next/link";

export default function Page() {
  const { id } = useParams();
  const [track, setTrack] = useState(null);

  useEffect(() => {
    if (!id) return;

    getTrack(id)
      .then(setTrack)
      .catch(console.error);
  }, [id]);

  if (!track) return <Loading />;

  // Request crystal clear 600x600 artwork
  const highResArtwork = track.artworkUrl ? track.artworkUrl.replace('100x100', '600x600') : null;

  return (
    <main className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(40px)',
        WebkitBackdropFilter: 'blur(40px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '30px',
        padding: '4rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4rem',
        width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        alignItems: 'center',
        position: 'relative'
      }}>
        
        {/* Close Button back to home */}
        <Link href="/" style={{
          position: 'absolute', top: '2rem', right: '2rem',
          color: 'rgba(255,255,255,0.3)', textDecoration: 'none',
          fontSize: '1.5rem', transition: 'color 0.3s', fontWeight: 'bold'
        }}
        onMouseOver={(e) => e.target.style.color = '#fff'}
        onMouseOut={(e) => e.target.style.color = 'rgba(255,255,255,0.3)'}
        >
          ✕
        </Link>

        {highResArtwork ? (
          <img 
            src={highResArtwork} 
            alt={track.trackName} 
            style={{
              width: '100%', maxWidth: '350px', height: 'auto', aspectRatio: '1/1',
              borderRadius: '24px', 
              objectFit: 'cover',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
            }} 
          />
        ) : (
          <div style={{
            width: '100%', maxWidth: '350px', aspectRatio: '1/1', borderRadius: '24px',
            background: 'linear-gradient(45deg, #222, #444)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '5rem'
          }}>🎵</div>
        )}

        <div style={{ flex: '1 1 300px' }}>
          <h1 style={{ 
            fontSize: '3.5rem', textAlign: 'left', marginBottom: '0.5rem', 
            background: 'none', WebkitTextFillColor: '#fff', color: '#fff'
          }}>
            {track.trackName}
          </h1>
          
          <div style={{ fontSize: '1.4rem', color: '#a1a1aa', marginBottom: '2rem', fontWeight: 500 }}>
            {track.artistName} <span style={{margin: '0 10px', opacity: 0.5}}>•</span> {track.collectionName || 'Single'}
          </div>

          {track.releaseDate && (
             <div style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.3)', marginBottom: '3rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
               Released: {new Date(track.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
             </div>
          )}

          {track.previewUrl && (
            <div style={{ marginTop: '2rem' }}>
              <div style={{fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em'}}>
                 Audio Preview
              </div>
              <audio controls src={track.previewUrl} style={{ width: '100%', height: '54px', filter: 'invert(1) hue-rotate(180deg) opacity(0.9)', borderRadius: '12px' }}>
                Your browser does not support the audio element.
              </audio>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}