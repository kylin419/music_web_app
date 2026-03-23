import Link from "next/link";

export default function TrackCard({ track }) {
  // Request crystal clear 600x600 artwork from iTunes instead of the default 100x100
  const highResArtwork = track.artworkUrl 
    ? track.artworkUrl.replace('100x100', '600x600') 
    : null;

  return (
    <Link href={`/track/${track.id}`} className="card" style={{ textDecoration: 'none' }}>
      <div className="card-img-container">
        {highResArtwork ? (
          <img src={highResArtwork} alt={track.trackName} className="card-img" />
        ) : (
          <div className="card-img" style={{ 
            background: 'linear-gradient(45deg, #222, #444)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontSize: '1.5rem' 
          }}>
            🎵
          </div>
        )}
      </div>

      <div className="card-body">
        <div className="card-info-main">
          <h2 className="card-title" title={track.trackName}>{track.trackName}</h2>
          
          <div className="card-meta">
            <div className="info-item" title={track.artistName}>
              {track.artistName}
            </div>
            {track.collectionName && (
              <>
                <span style={{color: '#555'}}>•</span>
                <div className="info-item" title={track.collectionName}>
                  {track.collectionName}
                </div>
              </>
            )}
          </div>
        </div>
        
        {track.previewUrl && (
          <div className="audio-preview" onClick={(e) => e.preventDefault()}>
            <audio controls src={track.previewUrl}>
              Your browser does not support audio.
            </audio>
          </div>
        )}
      </div>
    </Link>
  );
}