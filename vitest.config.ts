import { resolve } from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/__tests__/setup.ts'],
    include: ['src/**/*.{test,spec}.{js,ts}'],
    exclude: ['**/._*', 'node_modules/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'src/__tests__/', '**/*.d.ts', '**/*.config.*', '**/index.ts'],
    },
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
      '@core': resolve(import.meta.dirname, 'src/core'),
      '@components': resolve(import.meta.dirname, 'src/components'),
      '@services': resolve(import.meta.dirname, 'src/services'),
      '@domain': resolve(import.meta.dirname, 'src/domain'),
      '@data': resolve(import.meta.dirname, 'src/data'),
      '@styles': resolve(import.meta.dirname, 'src/styles'),
    },
  },
});
