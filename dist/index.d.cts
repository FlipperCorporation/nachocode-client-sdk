import { O as OnInitialized, b as NachocodeState, a as NachocodeSDK } from './shared.cjs';
export { d as NachoProvider, N as NachoProviderProps, c as NachocodeInitResponse, u as useNachocodeContext } from './shared.cjs';
import 'react';

/**
 * nachocode SDK를 로드하고 로드 상태를 반환하는 훅
 * @param apiKey - nachocode 대시보드에서 발급받은 API Key
 * @param options - SDK 초기화 옵션
 * @param version - 로드할 SDK 버전. 생략하면 최신 버전을 로드한다.
 * @param onInitialized - SDK 초기화 완료(`init`) 이벤트 콜백
 */
declare function useNachocode(apiKey: string, options?: Nachocode.InitializeOptions, version?: Nachocode.VersionString, onInitialized?: OnInitialized): NachocodeState;

/**
 * nachocode SDK 스크립트를 로드하고 초기화한다.
 *
 * 이미 로드가 진행 중이거나 완료된 경우 같은 `Promise` 를 반환하며,
 * 이때 새로 전달한 인자(`options`, `version`, `onInitialized`)는 사용되지 않는다.
 * @param apiKey - nachocode 대시보드에서 발급받은 API Key
 * @param options - SDK 초기화 옵션
 * @param version - 로드할 SDK 버전. 생략하면 최신 버전을 로드한다.
 * @param onInitialized - SDK 초기화 완료(`init`) 이벤트 콜백
 * @returns 초기화가 완료된 `Nachocode` SDK 객체
 */
declare function loadNachocode(apiKey: string, options?: Nachocode.InitializeOptions, version?: Nachocode.VersionString, onInitialized?: OnInitialized): Promise<NachocodeSDK>;

export { NachocodeSDK, NachocodeState, OnInitialized, loadNachocode, useNachocode };
