import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['src/**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['html', 'text', 'cobertura'],
      include: ['src/**/*.ts'],
      exclude: [
        'src/main.ts',
        '**/*.module.ts',
        '**/*.spec.ts',
        '**/*.dto.ts',
        '**/*.stub.ts',
        '**/*.strategy.ts',
        '**/*.decorator.ts',
        '**/*.interceptor.ts',
      ],
    },
  },
});
