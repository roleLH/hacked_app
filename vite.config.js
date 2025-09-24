import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: './index.js',
      name: 'Counter',
      fileName: 'counter'
    }
  },
  resolve: {
    alias: {
      vscode: '@codingame/monaco-languageclient/lib/vscode-compatibility',
    }
  }
})