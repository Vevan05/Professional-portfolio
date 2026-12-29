// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  vite: {
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            // Cache the shared Three.js core separately from its WebGL renderer.
            groups: [{ name: 'three-core', test: /three\.core\.js$/ }],
          },
        },
      },
    },
  },
});
