interface SpotifyNowPlayingResponse {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
  progress?: number;
  duration?: number;
}

export const getNowPlaying = async (): Promise<SpotifyNowPlayingResponse> => {
  const response = await fetch("/api/spotify/now-playing");

  if (!response.ok) {
    throw new Error(`Spotify now-playing request failed (${response.status})`);
  }

  return response.json();
};
