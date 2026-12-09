# 📦 nachocode Client SDK

![npm](https://img.shields.io/npm/v/nachocode-client-sdk)
![npm bundle size](https://img.shields.io/bundlephobia/min/nachocode-client-sdk)
![npm downloads](https://img.shields.io/npm/dm/nachocode-client-sdk)
![License](https://img.shields.io/npm/l/nachocode-client-sdk)

<!-- markdownlint-disable MD033 -->
<p align="center">
  <img src="https://cdn.nachocode.io/common/assets/images/logo.png" width="130" alt="nachocode Logo" style="margin-top: 50px; margin-left: 150px" />
</p>
<p align="center">
  <img src="https://cdn.nachocode.io/common/assets/images/character.png" width="170" alt="nachocode Character" style="margin-bottom: 30px;"/>
</p>
<!-- markdownlint-enable MD033 -->

> 🔔 **최신화 일자:** _2026-12-04_

## 목차

- [📦 nachocode Client SDK](#-nachocode-client-sdk)
  - [목차](#목차)
  - [개요](#개요)
  - [설치](#설치)
  - [사용법](#사용법)
    - [1️⃣ `NachoProvider`, `useNachocodeContext` (React Context 방식)](#1️⃣-nachoprovider-usenachocodecontext-react-context-방식)
    - [2️⃣ `useNachocode` (React Hook 방식)](#2️⃣-usenachocode-react-hook-방식)
      - [`useNachocode()` 반환값](#usenachocode-반환값)
    - [3️⃣ `loadNachocode` 직접 사용](#3️⃣-loadnachocode-직접-사용)
    - [4️⃣ 패키지에 포함된 SDK 사용 (`nachocode-client-sdk/bundled`)](#4️⃣-패키지에-포함된-sdk-사용-nachocode-client-sdkbundled)
  - [SDK 초기화 옵션 (`InitializeOptions`)](#sdk-초기화-옵션-initializeoptions)
  - [SDK 초기화 완료 콜백 (`onInitialized`)](#sdk-초기화-완료-콜백-oninitialized)
  - [SDK 버전 관리](#sdk-버전-관리)
  - [SDK 기능 사용](#sdk-기능-사용)
  - [네임스페이스 소개](#네임스페이스-소개)
  - [네임스페이스 (외부연동) 소개](#네임스페이스-외부연동-소개)
  - [기여자](#기여자)
  - [기여하기](#기여하기)
  - [라이선스](#라이선스)

---

## 개요

**nachocode Client SDK**는 **웹 개발자들이 네이티브 앱의 고유 기능을 손쉽게 활용할 수 있도록 돕는 SDK**입니다.

이 문서는 **SDK의 설치, 초기화, 주요 기능 및 사용 방법** 등을 안내합니다.

- [공식 문서 바로가기](https://developer.nachocode.io/docs/sdk/intro)

---

## 설치

```bash
npm install nachocode-client-sdk
```

또는

```bash
yarn add nachocode-client-sdk
```

> `NachoProvider`, `useNachocode`, `useNachocodeContext`는 Hooks를 사용하므로 React **16.8 이상**이 필요합니다.
> 그보다 낮은 버전의 React에서는 [`loadNachocode`](#3️⃣-loadnachocode-직접-사용)를 사용하세요.

---

## 사용법

nachocode Client SDK는 세 가지 방법으로 사용할 수 있습니다.
SDK를 CDN에서 받지 않고 웹 배포에 함께 포함하려면 [4️⃣ 패키지에 포함된 SDK 사용](#4️⃣-패키지에-포함된-sdk-사용-nachocode-client-sdkbundled)을 참고하세요.

### 1️⃣ `NachoProvider`, `useNachocodeContext` (React Context 방식)

- 애플리케이션 전체에서 `Nachocode`를 사용할 수 있도록 `Provider` 패턴을 제공합니다.
- `useNachocodeContext` 훅을 사용하여 `Nachocode` 객체에 접근할 수 있습니다.
- `useNachocodeContext` 훅은 반드시 `NachoProvider` 하위 컴포넌트에서 호출해야 하며, 그렇지 않으면 오류가 발생합니다.

```jsx
import { NachoProvider, useNachocodeContext } from 'nachocode-client-sdk';

function MyComponent() {
  const { Nachocode, isLoading, isError, error } = useNachocodeContext();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return <p>nachocode SDK 사용 가능!</p>;
}

export default function App() {
  return (
    <NachoProvider apiKey="your-api-key-here">
      <MyComponent />
    </NachoProvider>
  );
}
```

### 2️⃣ `useNachocode` (React Hook 방식)

- 특정 `Component`에서만 `Nachocode`를 사용하고 싶다면 `useNachocode` 훅을 사용하여 `Nachocode` 객체에 접근할 수 있습니다.

```jsx
import { useNachocode } from 'nachocode-client-sdk';

export default function MyComponent2() {
  const { Nachocode, isLoading, isError, error } = useNachocode('test-key');

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return <p>nachocode SDK 사용 가능!</p>;
}
```

#### `useNachocode()` 반환값

| 반환값      | 설명                                          |
| ----------- | --------------------------------------------- |
| `Nachocode` | nachocode SDK 객체                            |
| `isLoading` | SDK 로딩 상태 (`true` 또는 `false`)           |
| `isError`   | SDK 에러 여부 (`true` 또는 `false`)           |
| `error`     | SDK 로드 중 발생한 에러 (`Error` 또는 `null`) |

### 3️⃣ `loadNachocode` 직접 사용

- React 외부에서도 `loadNachocode` 함수를 직접 호출하여 사용 가능합니다.

```jsx
import { loadNachocode } from 'nachocode-client-sdk';

async function initSDK() {
  try {
    const Nachocode = await loadNachocode('your-api-key-here');
    console.log('nachocode SDK 로드 완료:', Nachocode);
  } catch (error) {
    console.error('nachocode SDK 로드 실패:', error);
  }
}

initSDK();
```

### 4️⃣ 패키지에 포함된 SDK 사용 (`nachocode-client-sdk/bundled`)

- 기본 방식은 SDK 본체(`client-sdk.min.js`)를 nachocode CDN에서 받아옵니다.
- `nachocode-client-sdk/bundled`에서 가져오면 **패키지에 포함된 SDK**로 초기화하며, CDN으로 SDK 요청을 보내지 않습니다.
- 외부 CDN 응답이 느리거나 불안정한 환경(특정 국가, 사내망 등)에서 SDK를 웹 배포에 함께 포함하고 싶을 때 사용하세요.
- `NachoProvider`, `useNachocodeContext`, `useNachocode`, `loadNachocode`의 이름과 사용법은 기본 방식과 같으므로 **가져오는 경로만 바꾸면 됩니다.**

```jsx
// import { NachoProvider, useNachocodeContext } from 'nachocode-client-sdk';
import {
  NachoProvider,
  useNachocodeContext,
} from 'nachocode-client-sdk/bundled';

export default function App() {
  return (
    <NachoProvider apiKey="your-api-key-here">
      <MyComponent />
    </NachoProvider>
  );
}
```

> ⚠️ 이 방식을 사용할 때 알아둘 점
>
> - SDK 본체가 애플리케이션 번들에 포함되어 번들 크기가 약 200KB(압축 전송 시 약 40KB) 늘어납니다.
> - SDK 버전이 설치한 패키지 버전에 고정됩니다. **SDK 업데이트를 반영하려면 `nachocode-client-sdk` 패키지를 업데이트한 뒤 다시 빌드·배포해야 합니다.**
> - `version` 인자(prop)는 사용되지 않습니다.
> - 두 경로를 한 애플리케이션에서 함께 쓰면 먼저 호출된 쪽의 방식으로 SDK가 로드됩니다. CDN 요청을 없애려면 모든 곳에서 `nachocode-client-sdk/bundled`를 사용하세요.

---

## SDK 초기화 옵션 (`InitializeOptions`)

nachocode Client SDK는 초기화 시 선택적으로 옵션을 설정할 수 있습니다.

초기화 옵션은 `NachoProvider`, `useNachocode`, `loadNachocode` 세 방식에서 모두 사용할 수 있습니다.

1. `NachoProvider` 방식에서 `options` 사용

   - `NachoProvider`에 `apiKey`와 함께 `options`를 전달할 수 있습니다:

   ```jsx
   <NachoProvider
     apiKey="your-api-key"
     options={{ sandbox: true, logger: true }}
   >
     <YourComponent />
   </NachoProvider>
   ```

2. `useNachocode` 훅에서 `options` 사용

   - 두 번째 인자로 `options`를 전달할 수 있습니다:

   ```jsx
   const { Nachocode, isLoading, isError, error } = useNachocode(
     'your-api-key',
     { sandbox: true, logger: true }
   );
   ```

3. `loadNachocode` 직접 호출 시 `options` 사용

   - 비 React 환경 또는 수동으로 초기화하고 싶을 때 사용합니다:

   ```jsx
   loadNachocode('your-api-key', {
     sandbox: true,
     logger: true,
   });
   ```

| 옵션 이름 | 타입    | 설명                                                                 |
| --------- | ------- | -------------------------------------------------------------------- |
| `sandbox` | boolean | ✅ 샌드박스 환경에서 테스트 시 `true`로 설정                         |
| `logger`  | boolean | ✅ 콘솔 로그를 통해 SDK 내부 동작을 디버깅하고 싶을 때 `true`로 설정 |

- `logger`는 기본적으로 true로 설정되어 있으며, 개발 중 디버깅에 유용합니다.
- `sandbox`는 실제 운영 API가 아닌 테스트 서버를 사용하는 경우 유용합니다.
- SDK는 페이지에서 **한 번만** 로드 및 초기화됩니다. 이미 로드가 시작된 뒤에 다른 `options`를 전달해도 반영되지 않습니다.

---

## SDK 초기화 완료 콜백 (`onInitialized`)

SDK 초기화가 완료되었을 때(`init` 이벤트) 호출할 콜백을 등록할 수 있습니다.

콜백은 앱 이름, 앱 버전, 디바이스 정보 등 애플리케이션 정보를 인자로 전달받습니다.

1. `NachoProvider`의 `onInitialized` prop

   ```jsx
   <NachoProvider
     apiKey="your-api-key"
     onInitialized={info => console.log('초기화 완료:', info?.appName)}
   >
     <YourComponent />
   </NachoProvider>
   ```

2. `useNachocode`, `loadNachocode`의 네 번째 인자 (`apiKey`, `options`, `version`, `onInitialized` 순서)

   ```jsx
   loadNachocode('your-api-key', undefined, undefined, info => {
     console.log('초기화 완료:', info?.appName);
   });
   ```

- 콜백은 `Nachocode.event.on('init', callback)`으로 등록됩니다.
- SDK 로드를 처음 시작한 호출의 콜백만 등록됩니다.

---

## SDK 버전 관리

최신 버전 로드 (기본)

- 최신 버전의 SDK를 항상 유지하려면 아래 코드를 사용하세요
- 현재 최신 버전 v.2.0.0

```jsx
loadNachocode('your-api-key'); // 최신 버전이 자동으로 로드됨
```

특정 버전 지정

- 특정 버전으로 고정하려면 다음과 같이 사용합니다

```jsx
loadNachocode('your-api-key', options, '2.0.0');
```

> 📢 최신 버전 사용이 권장되며, 특정 버전 고정은 호환성이 중요한 경우에만 사용하세요.

---

## SDK 기능 사용

- nachocode Client SDK가 초기화가 완료되면, `Nachocode` 네임스페이스 아래에 정의된 다양한 네이티브 기능을 사용할 수 있습니다.

- 아래 예시는 SDK의 일부 기능을 사용하는 방법을 보여줍니다.

  - **앱 정보 가져오기**

  ```jsx
  const appName = Nachocode.app.getAppName();
  console.log(`앱 이름: ${appName}`); // ex. "Nachocode Developer"
  ```

  - **디바이스 정보 확인**

  ```jsx
  const model = Nachocode.device.getDeviceModel();
  console.log(`디바이스 모델: ${model}`);
  ```

- 대부분의 기능은 웹 실행환경에선 무시되고, 앱 실행환경에서 정상 작동합니다.

---

## 네임스페이스 소개

nachocode SDK는 각 기능별로 **네임스페이스(namespace)** 로 구분되어 있습니다.  
아래는 주요 네임스페이스의 목록과 설명입니다. 각 네임스페이스에 대한 상세한 문서는 **문서 링크**에서 확인하세요.

| **네임스페이스** | **설명**                                                                         | **문서 링크**                                                                             |
| ---------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `app`            | 앱 이름, 버전, 패키지 이름 등의 정보를 제공합니다.                               | [앱 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/app)                 |
| `authentication` | 생체 인증(Fingerprint/Face ID) 등의 기능을 제공합니다.                           | [인증 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/authentication)    |
| `backkey`        | Android 디바이스의 네이티브 백 키 이벤트를 제어할 수 있습니다.                   | [백 키 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/backkey)          |
| `browser`        | 외부 또는 내부 브라우저로 URL을 열 수 있습니다.                                  | [브라우저 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/browser)       |
| `clipboard`      | 텍스트를 클립보드에 복사하거나 읽을 수 있습니다.                                 | [클립보드 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/clipboard)     |
| `device`         | 디바이스 모델, OS 버전, 배터리 및 네트워크 상태 등을 확인합니다.                 | [디바이스 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/device)        |
| `env`            | SDK 초기화 상태, 실행 환경(웹/앱) 등을 확인할 수 있습니다.                       | [환경 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/env)               |
| `event`          | 초기화, 포그라운드/백그라운드 전환, 네트워크 상태 변경 등의 이벤트를 처리합니다. | [이벤트 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/event)           |
| `iap`            | Google Play 및 Apple App Store 인앱 결제 기능을 제공합니다.                      | [인앱 결제 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/iap)          |
| `loading`        | 네이티브 로딩 인디케이터를 제어할 수 있습니다.                                   | [로딩 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/loading)           |
| `locale`         | 앱에서 지원하는 국가 목록을 조회하거나, 국가를 변경할 수 있습니다.               | [로케일 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/locale)          |
| `location`       | 현재 디바이스 위치의 경도, 위도를 확인할 수 있습니다.                            | [위치 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/location)          |
| `navigation`     | 앱의 네비게이션 스택을 제어하고 스와이프 제스처를 설정할 수 있습니다.            | [네비게이션 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/navigation)  |
| `permission`     | 카메라, 위치, 푸시 알림 등 디바이스 권한을 요청하고 상태를 확인할 수 있습니다.   | [권한 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/permission)        |
| `preference`     | 애플리케이션 내부 저장소를 통해 데이터를 저장 및 관리합니다.                     | [내부 저장소 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/preference) |
| `push`           | 푸시 알림 토큰을 관리하고 nachocode 서버에 등록할 수 있습니다.                   | [푸시 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/push)              |
| `scanner`        | QR 코드 스캔 및 기타 스캔 기능을 제공합니다.                                     | [스캐너 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/scanner)         |
| `setting`        | Pull to Refresh와 같은 설정 기능을 제공합니다.                                   | [설정 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/setting)           |
| `share`          | 네이티브 공유 UI를 통해 URL을 공유할 수 있습니다.                                | [공유 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/share)             |
| `store`          | 앱스토어 및 플레이스토어 상호작용 기능을 제공합니다.                             | [스토어 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/store)           |
| `tabbar`         | 앱 내부 탭바의 표시 여부 및 이동을 제어할 수 있습니다.                           | [탭 바 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/tabbar)           |
| `telecom`        | 통신사 위젯 관련 기능을 제공합니다.                                              | [통신사 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/telecom)         |
| `user`           | 사용자 고유 ID를 네이티브 레이어에서 관리할 수 있습니다.                         | [사용자 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/user)            |
| `vibration`      | 디바이스 진동 및 햅틱 피드백을 제어합니다.                                       | [진동 네임스페이스](https://developer.nachocode.io/docs/sdk/namespaces/vibration)         |

더 많은 네임스페이스와 사용법은 [공식 문서](https://developer.nachocode.io/docs/sdk/intro)를 확인하세요.

---

## 네임스페이스 (외부연동) 소개

nachocode SDK는 연동된 외부 솔루션의 기능들도 **네임스페이스(namespace)** 로 구분되어 있습니다.  
아래는 주요 네임스페이스의 목록과 설명입니다. 각 네임스페이스에 대한 상세한 문서는 **문서 링크**에서 확인하세요.

| **네임스페이스** | **설명**                                                           | **문서 링크**                                                                                      |
| ---------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `apple`          | Apple 계정을 통한 소셜 로그인 기능 등을 제공합니다.                | [Apple 네임스페이스](https://developer.nachocode.io/docs/sdk/integrations/apple/reference)         |
| `appsflyer`      | AppsFlyer 마케팅 애트리뷰션 및 사용자 트래킹 기능 등을 제공합니다. | [AppsFlyer 네임스페이스](https://developer.nachocode.io/docs/sdk/integrations/appsflyer/reference) |
| `facebook`       | Facebook 소셜 로그인 기능 등을 제공합니다.                         | [Facebook 네임스페이스](https://developer.nachocode.io/docs/sdk/integrations/facebook/reference)   |
| `firebase`       | Firebase Analytics 기능을 제공합니다.                              | [Firebase 네임스페이스](https://developer.nachocode.io/docs/sdk/integrations/firebase/reference)   |
| `google`         | Google 소셜 로그인 기능을 제공합니다.                              | [Google 네임스페이스](https://developer.nachocode.io/docs/sdk/integrations/google/reference)       |
| `kakao`          | Kakao 소셜 로그인 기능을 제공합니다.                               | [Kakao 네임스페이스](https://developer.nachocode.io/docs/sdk/integrations/kakao/reference)         |
| `naver`          | Naver 소셜 로그인 기능을 제공합니다.                               | [Naver 네임스페이스](https://developer.nachocode.io/docs/sdk/integrations/naver/reference)         |

더 많은 네임스페이스와 사용법은 [공식 문서](https://developer.nachocode.io/docs/sdk/intro)를 확인하세요.

---

## 기여자

<!-- markdownlint-disable MD033 -->
<table>
  <tr>
    <td align="center">
      <a href="https://github.com/kyu6e2" target="_blank">
        <img src="https://avatars.githubusercontent.com/kyu6e2" width="100px;" alt="Your GitHub Profile Picture"/><br>
        <sub>
          <b>Taekyu Park</b>
        </sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/johnhjh" target="_blank">
        <img src="https://avatars.githubusercontent.com/johnhjh" width="100px;" alt="GitHub Profile Picture"/><br>
        <sub>
          <b>John An</b>
        </sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/lazy-sky" target="_blank">
        <img src="https://avatars.githubusercontent.com/lazy-sky" width="100px;" alt="GitHub Profile Picture"/><br>
        <sub>
          <b>Ratel Kim</b>
        </sub>
      </a>
    </td>
  </tr>
</table>
<!-- markdownlint-enable MD033 -->

---

## 기여하기

nachocode Client SDK를 사용해주셔서 감사합니다! 🚀

궁금한 점이나 개선 사항이 있다면 [Issues](https://github.com/FlipperCorporation/nachocode-client-sdk/issues) 또는 [Pull Requests](https://github.com/FlipperCorporation/nachocode-client-sdk/pulls)를 통해 남겨주시거나,

언제든지 [support@nachocode.io](mailto:support@nachocode.io)로 문의를 보내주세요. 🙌

---

## 라이선스

이 프로젝트는 [MIT 라이선스](LICENSE) 하에 제공됩니다.
