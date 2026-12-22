import { getNowPlaying } from "../../services/spotify";

describe("Spotify service", () => {
  const originalFetch = global.fetch;
  const fetchMock: jest.MockedFunction<typeof fetch> = jest.fn();

  beforeEach(() => {
    global.fetch = fetchMock;
  });

  afterEach(() => {
    fetchMock.mockReset();
  });

  afterAll(() => {
    global.fetch = originalFetch;
  });

  it("requests playback status from the same-origin server endpoint", async () => {
    const responseBody = { isPlaying: false };
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => responseBody,
    } as Response);

    await expect(getNowPlaying()).resolves.toEqual(responseBody);
    expect(fetchMock).toHaveBeenCalledWith("/api/spotify/now-playing");
  });

  it("surfaces API errors to the widget", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 503,
    } as Response);

    await expect(getNowPlaying()).rejects.toThrow(
      "Spotify now-playing request failed (503)",
    );
  });
});
