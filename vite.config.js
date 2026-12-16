import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 주소가 jeejee525.github.io/the-goreniuss/ 라서 이 폴더 이름을 알려준다
  base: '/the-goreniuss/',
})
