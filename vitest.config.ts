import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [vue()],
  test: {
    include: ["components/**/*.test.ts", "packages/**/*.test.ts", "tools/**/*.test.ts"],
  },
})
