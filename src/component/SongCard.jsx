import React from "react";
import "./SongCard.css"; // Import CSS

function SongCard({ title, artist, cover, onClick, active }) {
  return (
    <div className={`song-card${active ? ' active' : ''}`} onClick={onClick}>
      <img src={cover} alt={title} className="song-cover" />
      <h3 className="song-title">{title}</h3>
      <p className="song-artist">{artist}</p>
    </div>
  );
}

export default SongCard;
