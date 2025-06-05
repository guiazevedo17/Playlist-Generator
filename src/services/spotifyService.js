import api from "./api";
import { getExportPlaylistEndpoint } from "./endpoints";

export const exportPlaylistToSpotify = async (songs = []) => {
  const token = localStorage.getItem("spotify_token");

  try {
    const response = await api.post(
      getExportPlaylistEndpoint(),
      {
        songs: songs.map(song => song.trim()),
      },
      {
        headers: token
          ? { Authorization: `Bearer ${token}` }
          : {}, // sem token se não tiver
      }
    );

    return response.data;
  } catch (error) {
    if (error.response?.status === 401 && error.response.data?.url) {
      return { url: error.response.data.url }; // redirecionar para Spotify
    }
    throw error;
  }
};
