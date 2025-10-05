import { defineConfig } from "vite";
import react from '@vitejs/plugin-react';
import path from 'path';


export default defineConfig({
  define: {
    'process.env': {}
  },
  plugins: [react()],
  base:"/",

  build: {
    outDir: "dist",
  },
  resolve: {
    alias: {
      vscode: '@codingame/monaco-languageclient/lib/vscode-compatibility',
    }
  }
})