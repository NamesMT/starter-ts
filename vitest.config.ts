import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      // Without this, source files that no test imports are left out of the report.
      include: ['src/**'],
    },
  },
}) as ReturnType<typeof defineConfig>
