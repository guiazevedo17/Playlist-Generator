import { useContext } from 'react';
import { PlaylistContext } from '../context/PlaylistContext';

export const usePlaylist = () => useContext(PlaylistContext);