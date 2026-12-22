module.exports = async (req, res) => {
  try {
    if (req.method !== "GET") {
      res.setHeader("Allow", "GET");
      return res.status(405).json({ error: "Method not allowed" });
    }

    const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } =
      process.env;

    if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) {
      return res.status(503).json({ error: "Spotify is not configured" });
    }

    const tokenResponse = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(
          `${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`,
        ).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: SPOTIFY_REFRESH_TOKEN,
      }),
    });

    if (!tokenResponse.ok) {
      console.error("Spotify token request failed:", tokenResponse.status);
      return res.status(502).json({ error: "Spotify authentication failed" });
    }

    const { access_token: accessToken } = await tokenResponse.json();
    if (!accessToken) {
      console.error("Spotify token response did not contain an access token");
      return res.status(502).json({ error: "Spotify authentication failed" });
    }

    const playbackResponse = await fetch(
      "https://api.spotify.com/v1/me/player/currently-playing",
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );

    if (playbackResponse.status === 204) {
      return res.status(200).json({ isPlaying: false });
    }

    if (!playbackResponse.ok) {
      console.error("Spotify playback request failed:", playbackResponse.status);
      return res.status(502).json({ error: "Spotify playback request failed" });
    }

    const playback = await playbackResponse.json();
    const track = playback.item;
    if (!playback.is_playing || !track) {
      return res.status(200).json({ isPlaying: false });
    }

    return res.status(200).json({
      isPlaying: true,
      title: track.name,
      artist: track.artists.map((artist) => artist.name).join(", "),
      album: track.album.name,
      albumImageUrl: track.album.images[0]?.url,
      songUrl: track.external_urls.spotify,
      progress: playback.progress_ms,
      duration: track.duration_ms,
    });
  } catch (error) {
    console.error("Spotify now-playing error:", error);
    return res.status(502).json({ error: "Spotify is unavailable" });
  }
};
