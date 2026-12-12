import type { MetadataRoute } from 'next';
import { CHANNEL_INFO } from '@/data/channel';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: CHANNEL_INFO.name,
    short_name: 'Vidya Bhavan',
    description: CHANNEL_INFO.tagline,
    start_url: '/',
    display: 'standalone',
    background_color: '#0F0F0F',
    theme_color: '#FF0000',
  };
}
