import { ReactElement } from 'react';
import { N as NachoProviderProps, O as OnInitialized, a as NachocodeSDK, b as NachocodeState } from './shared.cjs';
export { c as NachocodeInitResponse, u as useNachocodeContext } from './shared.cjs';

/**
 * `nachocode-client-sdk/bundled` 엔트리
 *
 * CDN에서 SDK 스크립트를 받아오는 대신, 패키지에 포함된 SDK로 초기화한다.
 * 기본 엔트리(`nachocode-client-sdk`)와 내보내는 이름·사용법이 같다.
 *
 * - SDK 본체가 이 엔트리를 사용하는 애플리케이션의 번들에 포함된다.
 * - SDK 버전은 패키지 버전에 고정되므로 `version` 인자는 사용되지 않는다.
 */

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
declare function loadNachocode(apiKey: string, options?: Nachocode.InitializeOptions, _version?: Nachocode.VersionString, onInitialized?: OnInitialized): Promise<NachocodeSDK>;
/**
 * 패키지에 포함된 nachocode SDK를 초기화하고, 하위 컴포넌트에 로드 상태를 제공하는 Provider
 *
 * React 16.8 이상이 필요하다. `version` prop 은 사용되지 않는다.
 */
declare function NachoProvider(props: NachoProviderProps): ReactElement;
/**
 * 패키지에 포함된 nachocode SDK를 초기화하고 로드 상태를 반환하는 훅
 * @param apiKey - nachocode 대시보드에서 발급받은 API Key
 * @param options - SDK 초기화 옵션
 * @param version - 사용되지 않는다. (SDK 버전은 패키지 버전에 고정)
 * @param onInitialized - SDK 초기화 완료(`init`) 이벤트 콜백
 */
declare function useNachocode(apiKey: string, options?: Nachocode.InitializeOptions, version?: Nachocode.VersionString, onInitialized?: OnInitialized): NachocodeState;

export { NachoProvider, NachoProviderProps, NachocodeSDK, NachocodeState, OnInitialized, loadNachocode, useNachocode };
