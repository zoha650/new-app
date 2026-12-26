import type { CapacitorConfig } from '@capacitor/cli'
const config: CapacitorConfig = {
  appId: 'app.thebetterself',
  appName: 'The Better Self',
  webDir: 'dist',
  android: { allowMixedContent: false },
  backgroundColor: '#141414',
  plugins: { SystemBars: { insetsHandling: 'css', style: 'DARK' } }
}
export default config
