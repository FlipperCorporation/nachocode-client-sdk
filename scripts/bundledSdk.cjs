/**
 * `vendor/client-sdk.min.js` (CDN 배포본)를 모듈로 가져올 수 있게 감싼다.
 *
 * 원본은 `<script>` 로 실행되는 것을 전제로 하므로, 그대로 import 하면
 *  - 불러오는 즉시 실행되어 서버(SSR) 환경에서 오류가 나고,
 *  - 번들러가 제공하는 `module`/`exports` 를 감지해 전역(`window.Nachocode`) 등록 방식이 달라진다.
 *
 * 그래서 원본을 함수 안에 넣어 호출한 시점에만 실행되게 하고, `module`/`exports`/`define` 을
 * 가려 항상 `<script>` 로 로드했을 때와 같은 경로(`window.Nachocode` 등록)를 타게 한다.
 * 원본 코드는 수정하지 않는다.
 *
 * Rollup(빌드)과 Jest(테스트)가 같은 변환을 사용한다.
 */

/** 변환 대상 파일 */
const VENDOR_SDK_PATTERN = /[\\/]vendor[\\/]client-sdk\.min\.js$/;

/**
 * @param {string} source - `client-sdk.min.js` 원본
 * @param {'esm' | 'cjs'} format - 출력 모듈 형식
 * @returns {string} `installNachocode(window)` 를 내보내는 모듈 코드
 */
function wrapSdkSource(source, format) {
  const declaration =
    format === 'cjs'
      ? 'exports.installNachocode = function installNachocode(window) {'
      : 'export function installNachocode(window) {';

  return [
    declaration,
    '(function () {',
    'var module, exports, define;',
    source,
    '}).call(window);',
    format === 'cjs' ? '};' : '}',
    '',
  ].join('\n');
}

/**
 * Rollup 플러그인
 */
function bundledSdk() {
  return {
    name: 'nachocode-bundled-sdk',
    transform(code, id) {
      if (!VENDOR_SDK_PATTERN.test(id)) return null;

      return { code: wrapSdkSource(code, 'esm'), map: { mappings: '' } };
    },
  };
}

module.exports = {
  VENDOR_SDK_PATTERN,
  wrapSdkSource,
  bundledSdk,
  // Jest transformer
  process(source) {
    return { code: wrapSdkSource(source, 'cjs') };
  },
};
