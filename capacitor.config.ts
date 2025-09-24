import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.12540266b8b141a7907ae1d7902f13f8',
  appName: 'CivicReport',
  webDir: 'dist',
  server: {
    url: 'https://12540266-b8b1-41a7-907a-e1d7902f13f8.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    Camera: {
      permissions: ['camera', 'photos']
    },
    Geolocation: {
      permissions: ['location']
    }
  }
};

export default config;