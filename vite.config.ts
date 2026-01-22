import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load toàn bộ biến môi trường từ thư mục gốc
  // Ép kiểu process as any để tránh lỗi TS2580 khi build trên môi trường Node cũ
  const env = loadEnv(mode, (process as any).cwd(), '');

  return {
    plugins: [react()],
    define: {
      // Định nghĩa process.env để tránh lỗi "process is not defined" trên trình duyệt
      // Sử dụng JSON.stringify để nhúng giá trị vào code khi build
      'process.env': {
        API_KEY: JSON.stringify(env.API_KEY || ''),
        NODE_ENV: JSON.stringify(mode)
      }
    }
  }
})