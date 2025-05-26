import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'


const outDir = path.join(__dirname, '..','..','extensions','bundle', 'assets');

function viteWrapCodeInIIFE(options: { files: string[] }): Plugin {

  return {
    name: "vite-wrap-code-in-iife",
    apply: 'build',
    enforce: "post",
    generateBundle(_outputOptions,bundle) {
      for (const [fileName, chunkOrAsset] of Object.entries(bundle)) {
        if (
          chunkOrAsset.type === "chunk" &&
          options.files &&
          options.files.includes(fileName)
        ) {
          chunkOrAsset.code = `(function () {${chunkOrAsset.code}})();`;
        }
      }
    },
  };
}
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),  tailwindcss(), viteWrapCodeInIIFE({ files: ["main.js"] })],
  build: {
    outDir,
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'src', 'main.tsx'),
      },
      output: {
        format: "umd",
        entryFileNames: 'main.js',
        assetFileNames: '[name][extname]', 
      },
      treeshake: true,
    }
  },
})
