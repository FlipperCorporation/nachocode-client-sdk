import dts from 'rollup-plugin-dts';
import typescript from 'rollup-plugin-typescript2';

import bundledSdkPlugin from './scripts/bundledSdk.cjs';

// 엔트리 포인트. 두 엔트리가 함께 쓰는 코드는 `dist/shared.*` 로 분리되어
// 로드 상태(캐시)와 React Context 를 공유한다.
const input = {
  index: 'src/index.ts', // CDN에서 SDK를 로드
  bundled: 'src/bundled.ts', // 패키지에 포함된 SDK로 초기화 (`nachocode-client-sdk/bundled`)
};

export default [
  {
    input,
    output: [
      // CJS 빌드 (`"type": "module"` 패키지이므로 반드시 `.cjs` 확장자 사용)
      {
        dir: 'dist',
        format: 'cjs',
        entryFileNames: '[name].cjs',
        chunkFileNames: 'shared.cjs',
        sourcemap: true,
      },
      // ESM 빌드
      {
        dir: 'dist',
        format: 'esm',
        entryFileNames: '[name].esm.js',
        chunkFileNames: 'shared.esm.js',
        sourcemap: true,
      },
    ],
    plugins: [
      // `vendor/client-sdk.min.js` 를 모듈로 변환
      bundledSdkPlugin.bundledSdk(),
      // TypeScript 변환 (타입 오류가 있으면 빌드 실패)
      typescript({
        tsconfig: './tsconfig.json',
        include: ['src/**/*', 'types/**/*'],
        tsconfigOverride: {
          compilerOptions: {
            noEmit: false,
            removeComments: true,
            sourceMap: true,
          },
        },
      }),
    ],
    // react 및 하위 경로(react/jsx-runtime 등)는 번들에 포함하지 않음
    external: [/^react($|\/)/],
  },
  {
    // 타입 선언 파일 빌드 (전역 `Nachocode` 네임스페이스 선언 포함)
    input,
    output: [
      // ESM 소비자용
      {
        dir: 'dist',
        format: 'es',
        entryFileNames: '[name].d.ts',
        chunkFileNames: 'shared.d.ts',
      },
      // CJS 소비자용
      {
        dir: 'dist',
        format: 'es',
        entryFileNames: '[name].d.cts',
        chunkFileNames: 'shared.d.cts',
      },
    ],
    plugins: [dts()],
  },
];
