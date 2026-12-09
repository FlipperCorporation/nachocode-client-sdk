export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'], // Jest DOM matchers 로드
  roots: ['<rootDir>/tests'], // tests 폴더 내 테스트만 실행
  collectCoverageFrom: ['src/**/*.{ts,tsx}'], // 테스트에서 불러오지 않은 소스도 커버리지에 포함
  // `vendor/client-sdk.min.js` 를 빌드와 같은 방식으로 모듈로 변환
  transform: {
    '[\\\\/]vendor[\\\\/]client-sdk\\.min\\.js$':
      '<rootDir>/scripts/bundledSdk.cjs',
  },
  restoreMocks: true, // 테스트마다 spy/mock 원복
};
