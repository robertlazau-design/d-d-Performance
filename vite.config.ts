import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// No Gemini key is ever copied into the browser bundle. The old React
// prototype's AI chat (components/AIChat.tsx) needs a server function holding
// the key before it can work; until then it shows its "call the shop" message.
export default defineConfig(() => {
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
