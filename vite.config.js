import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages 는 <user>.github.io/<repo>/ 하위로 서빙한다 —
  // base 가 없으면 자산 경로가 도메인 루트를 가리켜 전부 404 가 난다
  base: '/cat-dancing-page/',
  plugins: [react()],
})
