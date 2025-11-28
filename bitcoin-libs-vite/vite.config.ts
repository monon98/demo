import { defineConfig } from 'vite';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    lib: {
      entry: {
        // index: resolve(__dirname, 'src/index.js'),
        // ecpairWrapper: resolve(__dirname, 'src/ecpairWrapper.js'),
        main: resolve(__dirname, 'src/main.js'),
      },
      // fileName: (format) => `bitcoin-libs-${format}.js`,
      fileName: 'bitcoin-libs',
      name: 'BitcoinLibs',
      formats: ['iife', 'umd'],
    },
    rollupOptions: {
      // input: {
      //   index: resolve(__dirname, 'src/index.js'),
      //   ecpairWrapper: resolve(__dirname, 'src/ecpairWrapper.js'),
      // },
      // output: {
      //   entryFileNames: 'bitcoin-libs-main.js',
      //   format: 'umd',
      //   name: 'bitcoin-libs',
      //   inlineDynamicImports: false,
      //   extend: true,
      // },
    },
  },
});
