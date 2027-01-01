"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Video, Volume2, VolumeX, X } from "lucide-react";

const VIDEO = "/video/LEGACY%20-%20PIXY%20%20(Slowed).mp4";

export default function MusicPlayer() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [videoOpen, setVideoOpen] = useState(false);
  const [available, setAvailable] = useState(true);
  const [levels, setLevels] = useState<number[]>(Array(12).fill(0.12));
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(1);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  useEffect(() => {
    const player = video.current;
    if (player) {
      player.loop = true;
      player.volume = 1;
      player.muted = false;
      void player.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
    const startOnEnter = () => { void video.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); };
    const startWhileHeld = () => { void video.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); };
    const stopWhenReleased = () => { video.current?.pause(); setPlaying(false); };
    window.addEventListener("site:enter", startOnEnter);
    window.addEventListener("site:hold-start", startWhileHeld);
    window.addEventListener("site:hold-end", stopWhenReleased);
    return () => {
      window.removeEventListener("site:enter", startOnEnter);
      window.removeEventListener("site:hold-start", startWhileHeld);
      window.removeEventListener("site:hold-end", stopWhenReleased);
    };
  }, []);

  async function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (player.paused) {
      try {
        const AudioContextClass = window.AudioContext;
        const context = contextRef.current ?? new AudioContextClass();
        contextRef.current = context;
        if (!sourceRef.current) {
          const source = context.createMediaElementSource(player);
          const analyser = context.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.78;
          source.connect(analyser);
          analyser.connect(context.destination);
          sourceRef.current = source;
          analyserRef.current = analyser;
        }
        await context.resume();
        await player.play();
        setPlaying(true);
      } catch { setPlaying(false); }
    } else {
      player.pause();
      setPlaying(false);
    }
  }

  function openVideo() {
    const player = video.current;
    if (player?.paused) void togglePlayback();
    setVideoOpen(true);
  }

  function closeVideo() {
    setVideoOpen(false);
    // Keep the single video element playing so its audio remains in sync.
  }

  useEffect(() => {
    if (!playing || !analyserRef.current) return;
    const analyser = analyserRef.current;
    const samples = new Uint8Array(analyser.frequencyBinCount);
    const timer = window.setInterval(() => {
      setElapsed(video.current?.currentTime ?? 0);
      if (video.current?.duration) setDuration(video.current.duration);
      analyser.getByteFrequencyData(samples);
      const next = Array.from({ length: 12 }, (_, index) => {
        const start = Math.floor((index / 12) * samples.length * 0.7);
        const end = Math.max(start + 1, Math.floor(((index + 1) / 12) * samples.length * 0.7));
        const average = samples.slice(start, end).reduce((sum, value) => sum + value, 0) / (end - start);
        return Math.max(0.12, average / 255);
      });
      setLevels(next);
    }, 55);
    return () => window.clearInterval(timer);
  }, [playing]);

  if (!available) return null;

  return (
    <>
      <aside className="music-widget" aria-label="Site music player">
        <span className={`music-disc ${playing ? "is-playing" : ""}`} aria-hidden="true"><Volume2 size={17} /></span>
        <div className="music-meta"><strong>legacy</strong><span>{playing ? "Now playing" : "slowed + reverb"}</span></div>
        <div className="music-bars" aria-hidden="true">{levels.map((level, index) => <i key={index} style={{ height: `${4 + level * 18}px` }} />)}</div>
        <div className="music-volume-control">
          <button className="music-icon-button" onClick={() => { const nextMuted = !muted; setMuted(nextMuted); if (video.current) video.current.muted = nextMuted; }} aria-label={muted ? "Unmute video" : "Mute video"}>{muted || volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}</button>
          <input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => { const nextVolume = Number(event.target.value); setVolume(nextVolume); setMuted(nextVolume === 0); if (video.current) { video.current.volume = nextVolume; video.current.muted = nextVolume === 0; } }} />
        </div>
        <button className="music-icon-button" onClick={openVideo} aria-label="Open music video"><Video size={17} /></button>
        <button className="music-play-button" onClick={() => void togglePlayback()} aria-label={playing ? "Pause music" : "Play music"}>
          {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
        </button>
      </aside>
      <div className={`lyrics-backdrop ${videoOpen ? "is-visible" : ""}`} onClick={closeVideo}>
        <section className="lyrics-panel video-panel" role="dialog" aria-modal="true" aria-labelledby="video-title" onClick={(event) => event.stopPropagation()}>
          <button className="lyrics-close" onClick={closeVideo} aria-label="Close video"><X size={18} /></button>
          <span className="lyrics-kicker">NOW PLAYING</span><h2 id="video-title">i don&apos;t know why they hate on me...</h2>
          <video ref={video} className="music-video" src={VIDEO} controls={videoOpen} playsInline preload="metadata" onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 1)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setAvailable(false)} />
          <span className="video-hint">snakes everywhere bro</span>
        </section>
      </div>
    </>
  );
}
