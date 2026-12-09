/**
 * `nachocode-client-sdk/bundled` 엔트리
 *
 * CDN에서 SDK 스크립트를 받아오는 대신, 패키지에 포함된 SDK로 초기화한다.
 * 기본 엔트리(`nachocode-client-sdk`)와 내보내는 이름·사용법이 같다.
 *
 * - SDK 본체가 이 엔트리를 사용하는 애플리케이션의 번들에 포함된다.
 * - SDK 버전은 패키지 버전에 고정되므로 `version` 인자는 사용되지 않는다.
 */

// Module dependencies
import type { ReactElement } from 'react';

// Custom module dependencies
import { installNachocode } from '../vendor/client-sdk.min.js';
import { loadNachocode as loadInstalledNachocode } from './loadNachocode';
import { useNachoProvider } from './NachocodeProvider';
import type { NachoProviderProps } from './NachocodeProvider';
import type { NachocodeSDK, NachocodeState, OnInitialized } from './types';
import { useNachocodeLoader } from './useNachocode';

export { useNachocodeContext } from './NachocodeProvider';
export type { NachoProviderProps } from './NachocodeProvider';
export type {
  NachocodeInitResponse,
  NachocodeSDK,
  NachocodeState,
  OnInitialized,
} from './types';

/**
 * 패키지에 포함된 nachocode SDK를 초기화한다. CDN 요청을 보내지 않는다.
 *
 * 이미 로드가 진행 중이거나 완료된 경우 같은 `Promise` 를 반환하며,
 * 이때 새로 전달한 인자(`options`, `onInitialized`)는 사용되지 않는다.
 * @param apiKey - nachocode 대시보드에서 발급받은 API Key
 * @param options - SDK 초기화 옵션
 * @param _version - 사용되지 않는다. (SDK 버전은 패키지 버전에 고정)
 * @param onInitialized - SDK 초기화 완료(`init`) 이벤트 콜백
 * @returns 초기화가 완료된 `Nachocode` SDK 객체
 */
export function loadNachocode(
  apiKey: string,
  options?: Nachocode.InitializeOptions,
  _version?: Nachocode.VersionString,
  onInitialized?: OnInitialized
): Promise<NachocodeSDK> {
  // 서버 환경·`apiKey` 누락은 아래 공통 로더가 거부한다.
  // 이미 SDK가 있으면 (ex. `<script>` 태그로 직접 추가) 그대로 사용한다.
  if (
    typeof window !== 'undefined' &&
    typeof document !== 'undefined' &&
    apiKey &&
    !window.Nachocode
  ) {
    try {
      installNachocode(window);
    } catch (error) {
      return Promise.reject(
        // 포함된 SDK 실행 실패
        new Error('[Nachocode] Failed to evaluate the bundled SDK.', {
          cause: error,
        })
      );
    }

    // 여기서 넘어가면 공통 로더가 CDN 스크립트를 추가하므로 직접 거부한다.
    if (!window.Nachocode) {
      return Promise.reject(
        new Error('[Nachocode] Failed to initialize Nachocode SDK instance.')
      );
    }
  }

  // `window.Nachocode` 가 있으므로 스크립트 로드 없이 초기화만 수행된다.
  return loadInstalledNachocode(apiKey, options, undefined, onInitialized);
}

/**
 * 패키지에 포함된 nachocode SDK를 초기화하고, 하위 컴포넌트에 로드 상태를 제공하는 Provider
 *
 * React 16.8 이상이 필요하다. `version` prop 은 사용되지 않는다.
 */
export function NachoProvider(props: NachoProviderProps): ReactElement {
  return useNachoProvider(loadNachocode, props);
}

/**
 * 패키지에 포함된 nachocode SDK를 초기화하고 로드 상태를 반환하는 훅
 * @param apiKey - nachocode 대시보드에서 발급받은 API Key
 * @param options - SDK 초기화 옵션
 * @param version - 사용되지 않는다. (SDK 버전은 패키지 버전에 고정)
 * @param onInitialized - SDK 초기화 완료(`init`) 이벤트 콜백
 */
export function useNachocode(
  apiKey: string,
  options?: Nachocode.InitializeOptions,
  version?: Nachocode.VersionString,
  onInitialized?: OnInitialized
): NachocodeState {
  return useNachocodeLoader(
    'useNachocode',
    loadNachocode,
    apiKey,
    options,
    version,
    onInitialized
  );
}
