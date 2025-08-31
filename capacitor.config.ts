import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.25c83e2d0a1d4a20b3001c3358cb5603',
  appName: 'Parcel Pro Mobile',
  webDir: 'dist',
  server: {
    url: 'https://25c83e2d-0a1d-4a20-b300-1c3358cb5603.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  android: {
    allowMixedContent: true
  },
  ios: {
    contentInset: 'automatic'
  }
};

export default config;