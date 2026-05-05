import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.rahmat.ludo',
  appName: 'Ludo',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
