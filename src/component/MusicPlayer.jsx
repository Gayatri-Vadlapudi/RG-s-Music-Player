
import React,{useState,useRef,useEffect} from "react";
import {songs} from '../data/songs';
import SongCard from "./SongCard";
import "./MusicPlayer.css";

import {FaPlay,FaPause,FaForward,FaBackward} from 'react-icons/fa';



function MusicPlayer(){
    const[current,setCurrent]=useState(0);
    const [duration,setDuration]=useState(0);
    const [currentTime, setCurrentTime] = useState(0)
    const [isPlaying,setIsPlaying]=useState(false);
    const audioRef=useRef(new Audio(songs[current].src))
    const songListRef = useRef(null);

    useEffect(() => {
    // stop old audio and load new one
    audioRef.current.pause();
    audioRef.current = new Audio(songs[current].src);

    // ✅ set duration and update progress
    audioRef.current.onloadedmetadata = () => {
      setDuration(audioRef.current.duration);
    };

    audioRef.current.ontimeupdate = () => {
      setCurrentTime(audioRef.current.currentTime);
    };

    // ✅ auto play next song when ended
    audioRef.current.onended = () => {
      setCurrent((prev) => (prev + 1) % songs.length);
    };
    if (isPlaying) {
      audioRef.current.play().catch((err) => console.log("Playback error:", err));
    }
  }, [current,isPlaying]);

    useEffect(() => {
      const activeCard = songListRef.current?.querySelector('.song-card.active');
      activeCard?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }, [current]);

    const playPause=()=>{
        if(isPlaying){
            audioRef.current.pause();
        }else{
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };
    const nextSong=()=>{
        setCurrent((current+1)%songs.length);
    }
    const prevSong=()=>{
        setCurrent((current-1+songs.length)%songs.length);
    }
    const scrollSongList = (direction) => {
      const container = songListRef.current;
      if (!container) return;
      const amount = container.clientWidth * 0.8;
      container.scrollBy({ left: direction * amount, behavior: 'smooth' });
    };
    const formatTime = (time) => {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
};
    return (
        <div className="player">
            <img src={songs[current].cover} alt={songs[current].title} className="cover"/>
            <div className="progress-container">
  <input
    type="range"
    min="0"
    max={duration}
    value={currentTime}
    onChange={(e) => {
      audioRef.current.currentTime = e.target.value;
      setCurrentTime(e.target.value);
    }}
  />
  <div className="time">
    <span>{formatTime(currentTime)}</span>
    <span>{formatTime(duration)}</span>
  </div>
</div>
            <h2>{songs[current].title}</h2>
            <p>{songs[current].artist}</p>
            <div className="controls">
                <button onClick={prevSong} ><FaBackward/></button>
                <button onClick={playPause} >{isPlaying?<FaPause/>:<FaPlay/>}</button>
                <button onClick={nextSong} ><FaForward/></button>
            </div>
            <div className="song-list-wrapper">
              <button className="carousel-button prev" onClick={() => scrollSongList(-1)} aria-label="Scroll left">
                <FaBackward />
              </button>
              <div className="song-list" ref={songListRef}>
  {songs.map((song, index) => (
    <SongCard
      key={index}
      title={song.title}
      artist={song.artist}
      cover={song.cover}
      active={current === index}
      onClick={() => setCurrent(index)}
    />
  ))}
</div>
              <button className="carousel-button next" onClick={() => scrollSongList(1)} aria-label="Scroll right">
                <FaForward />
              </button>
            </div>
        </div>
        
    );
}
export default MusicPlayer;