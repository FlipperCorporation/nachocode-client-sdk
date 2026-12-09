/**
 * `client-sdk.min.js` 는 빌드·테스트 시 `scripts/bundledSdk.cjs` 로 감싸져
 * 아래 함수를 내보내는 모듈로 변환된다.
 */

/**
 * SDK 본체를 실행해 `target.Nachocode` 에 등록한다.
 * @param target - SDK를 등록할 전역 객체 (`window`)
 */
export function installNachocode(target: Window): void;
