
import { useEffect, useRef } from "react";

interface LoadingScreenProps {
  isLoading: boolean;
  onComplete: () => void;
}

export function LoadingScreen({ isLoading, onComplete }: LoadingScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  // Estimated video duration in seconds (actual: 10s, playback speed: 1.5x)
  const VIDEO_DURATION = 10 / 1.5; // ≈6.67 seconds

  useEffect(() => {
    if (isLoading) {
      // Set playback speed
      if (videoRef.current) {
        videoRef.current.playbackRate = 1.5;
      }
      // Hide loading after video duration
      const timeout = setTimeout(() => {
        onComplete();
      }, VIDEO_DURATION * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isLoading, onComplete]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <video
        ref={videoRef}
        src={"/attached_assets/copy_F8792C2F-751B-48AC-9B48-E65F62BCCFE5.mp4"}
        autoPlay
        loop
        muted
        playsInline
        style={{ maxWidth: '320px', maxHeight: '320px', width: '80vw', height: 'auto', zIndex: 1, borderRadius: '1.5rem', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}
      />
    </div>
  );
}
