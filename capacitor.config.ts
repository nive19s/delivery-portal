import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'Parcel Pro Mobile',
  webDir: 'dist',
  // server: {
  //   url: 'https://25c83e2d-0a1d-4a20-b300-1c3358cb5603.lovableproject.com?forceHideBadge=true',
  //   cleartext: true
  // },
  android: {
    allowMixedContent: true
  },
  ios: {
    contentInset: 'automatic'
  }
};

export default config;