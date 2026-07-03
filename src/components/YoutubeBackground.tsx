import { useEffect, useRef, useState, CSSProperties } from "react";

interface YoutubeBackgroundProps {
  videoId: string;
  startSeconds?: number;
  endSeconds?: number;
  className?: string;
  style?: CSSProperties;
}

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT?: any;
  }
}

export function YoutubeBackground({
  videoId,
  startSeconds = 0,
  endSeconds,
  className = "",
  style = {},
}: YoutubeBackgroundProps) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const playerRef = useRef<any>(null);
  const [apiLoaded, setApiLoaded] = useState(false);
  const checkIntervalRef = useRef<any>(null);

  // Load YouTube Iframe API
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      setApiLoaded(true);
      return;
    }

    // Check if script already injected
    const existingScript = document.getElementById("youtube-iframe-api-script");
    if (!existingScript) {
      const tag = document.createElement("script");
      tag.id = "youtube-iframe-api-script";
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }

    // Polling for YT readiness because onYouTubeIframeAPIReady might be triggered before our component mounts
    checkIntervalRef.current = setInterval(() => {
      if (window.YT && window.YT.Player) {
        setApiLoaded(true);
        clearInterval(checkIntervalRef.current);
      }
    }, 100);

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevCallback) prevCallback();
      setApiLoaded(true);
    };

    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
      }
    };
  }, []);

  // Inject a small style block to make sure the iframe always fills the container and respects absolute positioning
  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.innerHTML = `
      .yt-bg-container iframe {
        width: 100% !important;
        height: 100% !important;
        position: absolute !important;
        top: 0 !important;
        left: 0 !important;
        pointer-events: none !important;
      }
    `;
    document.head.appendChild(styleEl);
    return () => {
      document.head.removeChild(styleEl);
    };
  }, []);

  // Initialize player when API is loaded
  useEffect(() => {
    if (!apiLoaded || !container) return;

    let timeUpdateInterval: any = null;

    // Create a unique element ID for the player
    const elementId = `yt-player-${Math.random().toString(36).substring(2, 9)}`;
    const child = document.createElement("div");
    child.id = elementId;
    child.style.width = "100%";
    child.style.height = "100%";
    child.style.position = "absolute";
    child.style.top = "0";
    child.style.left = "0";
    container.appendChild(child);

    playerRef.current = new window.YT.Player(elementId, {
      width: "100%",
      height: "100%",
      host: "https://www.youtube-nocookie.com",
      videoId,
      playerVars: {
        autoplay: 1,
        mute: 1,
        controls: 0,
        showinfo: 0,
        rel: 0,
        playsinline: 1,
        iv_load_policy: 3,
        modestbranding: 1,
        disablekb: 1,
        fs: 0,
        start: startSeconds,
        enablejsapi: 1,
        origin: window.location.origin,
        ...(endSeconds ? { end: endSeconds } : {}),
      },
      events: {
        onReady: (event: any) => {
          event.target.mute();
          event.target.playVideo();
          
          if (endSeconds) {
            timeUpdateInterval = setInterval(() => {
              if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
                const currentTime = playerRef.current.getCurrentTime();
                if (currentTime >= endSeconds - 0.5) {
                  playerRef.current.seekTo(startSeconds);
                  playerRef.current.playVideo();
                }
              }
            }, 250);
          }
        },
        onStateChange: (event: any) => {
          const ended = window.YT?.PlayerState?.ENDED ?? 0;
          const paused = window.YT?.PlayerState?.PAUSED ?? 2;
          
          if (event.data === ended) {
            event.target.seekTo(startSeconds);
            event.target.playVideo();
          }
          if (event.data === paused) {
            event.target.playVideo();
          }
        },
      },
    });

    return () => {
      if (timeUpdateInterval) {
        clearInterval(timeUpdateInterval);
      }
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        try {
          playerRef.current.destroy();
        } catch (e) {
          console.error(e);
        }
      }
      if (container) {
        container.innerHTML = "";
      }
    };
  }, [apiLoaded, container, videoId, startSeconds, endSeconds]);

  return (
    <div
      ref={setContainer}
      className={`absolute overflow-hidden pointer-events-none select-none yt-bg-container ${className}`}
      style={{
        ...style,
      }}
    />
  );
}
