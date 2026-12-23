import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../data/portfolio';

// Global single-decoder registry enforcing max 1 active decoding video at any moment
const activeVideoListeners = new Set<(activeId: string | null) => void>();
let currentPlayingId: string | null = null;

function claimVideoSlot(id: string | null) {
  currentPlayingId = id;
  activeVideoListeners.forEach((fn) => fn(id));
}

interface ProjectVisualProps {
  project: ProjectItem;
  theme: 'dark' | 'light';
}

export function ProjectVisual({ project, theme }: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [imgError, setImgError] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isActiveSlot, setIsActiveSlot] = useState(false);

  const saveData =
    typeof navigator !== 'undefined' &&
    'connection' in navigator &&
    Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    );

  const posterSrc = project.previewPoster ?? project.previewImage;
  const showPoster = Boolean(posterSrc) && !imgError;
  const allowVideo =
    Boolean(project.previewVideo) && !videoError && !prefersReducedMotion && !saveData;

  useEffect(() => {
    if (!allowVideo || !containerRef.current) return;

    const handleSlotChange = (activeId: string | null) => {
      const active = activeId === project.id;
      setIsActiveSlot(active);
      const video = videoRef.current;
      if (!video) return;
      if (!active && !video.paused) {
        video.pause();
        setIsPlaying(false);
      }
    };

    activeVideoListeners.add(handleSlotChange);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const video = videoRef.current;
        if (!entry || !video) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          claimVideoSlot(project.id);
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          if (!video.paused) {
            video.pause();
            setIsPlaying(false);
          }
          if (currentPlayingId === project.id) {
            claimVideoSlot(null);
          }
        }
      },
      { threshold: [0, 0.35, 0.6] }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      activeVideoListeners.delete(handleSlotChange);
      if (currentPlayingId === project.id) {
        claimVideoSlot(null);
      }
    };
  }, [allowVideo, project.id]);

  const badgeLabel = allowVideo
    ? isPlaying
      ? 'LOOP · ACTIVE'
      : 'LOOP · STANDBY'
    : showPoster
      ? project.previewVideo
        ? 'STILL POSTER'
        : 'LIVE CAPTURE'
      : 'SPEC PLATE';

  return (
    <div
      ref={containerRef}
      className={`visual-frame visual-frame--${theme}`}
      aria-label={`${project.title} visual preview`}
    >
      <div className="visual-frame__bar" aria-hidden="true">
        <span className="visual-frame__dots">
          <span />
          <span />
          <span />
        </span>
        <span className="visual-frame__slug">
          {project.demoUrl
            ? project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
            : `github.com/Nathan00yiu/${project.repoName ?? ''}`}
        </span>
        <span className="visual-frame__badge">{badgeLabel}</span>
      </div>

      <div className="visual-frame__canvas">
        {allowVideo && project.previewVideo ? (
          <video
            ref={videoRef}
            className="visual-frame__media"
            src={project.previewVideo}
            poster={showPoster ? posterSrc : undefined}
            autoPlay={isActiveSlot}
            muted
            loop
            playsInline
            preload="none"
            width={1280}
            height={800}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setVideoError(true)}
          />
        ) : showPoster && posterSrc ? (
          <img
            className="visual-frame__media"
            src={posterSrc}
            alt={`Visual preview of ${project.title}`}
            loading="lazy"
            decoding="async"
            width={1280}
            height={800}
            onError={() => setImgError(true)}
          />
        ) : (
          <SchematicPlate project={project} theme={theme} />
        )}
      </div>
    </div>
  );
}

function SchematicPlate({
  project,
  theme,
}: {
  project: ProjectItem;
  theme: 'dark' | 'light';
}) {
  return (
    <div className={`schematic schematic--${theme}`}>
      <div className="schematic__grid" aria-hidden="true" />
      <div className="schematic__top">
        <span className="schematic__cat">{project.category}</span>
        <span className="schematic__lang">{project.primaryLanguage}</span>
      </div>

      <div className="schematic__center">
        <p className="schematic__metric">{project.keyMetric}</p>
        <p className="schematic__unit">{project.keyMetricUnit}</p>
      </div>

      <ol className="schematic__flow" aria-label="System pipeline">
        {project.pipeline.map((step, idx) => (
          <li className="schematic__node" key={step}>
            <span className="schematic__node-idx">0{idx + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
