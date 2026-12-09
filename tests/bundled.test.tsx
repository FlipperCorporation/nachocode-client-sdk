import { render, screen } from '@testing-library/react';
import { NachoProvider, useNachocode } from '../src/bundled';
import { LATEST_VERSION } from '../src/constants';
import { useNachocodeContext } from '../src/index';
import { createSdkMock } from './helpers/sdkMock';

type Bundled = typeof import('../src/bundled');
type Index = typeof import('../src/index');

const setSdk = (sdk?: Record<string, any>) => {
  (window as any).Nachocode = sdk;
};

/**
 * 실제 SDK 본체(vendor/client-sdk.min.js)를 jsdom 에서 실행해 확인한다.
 */
describe('nachocode-client-sdk/bundled', () => {
  let bundled: Bundled;
  let index: Index;

  beforeEach(async () => {
    document.head.innerHTML = '';
    setSdk(undefined);
    jest.spyOn(console, 'error').mockImplementation(() => {});

    // 모듈 내부 캐시(cachedPromise)를 테스트마다 초기화
    jest.resetModules();
    bundled = await import('../src/bundled');
    index = await import('../src/index');
  });

  describe('loadNachocode', () => {
    test('스크립트를 추가하지 않고, 패키지에 포함된 SDK로 초기화한다', async () => {
      const sdk = await bundled.loadNachocode('test-key');

      expect(document.querySelectorAll('script')).toHaveLength(0);
      expect(sdk).toBe(window.Nachocode);
      expect(sdk.env.getSDKVersion()).toBe(LATEST_VERSION);
      expect(sdk.env.isInitialized()).toBe(true);
    });

    test('불러오기만 해서는 SDK가 실행되지 않는다', () => {
      expect(window.Nachocode).toBeUndefined();
    });

    test('version 인자는 무시한다', async () => {
      const sdk = await bundled.loadNachocode('test-key', undefined, '1.0.0');

      expect(document.querySelectorAll('script')).toHaveLength(0);
      expect(sdk.env.getSDKVersion()).toBe(LATEST_VERSION);
    });

    test('이미 SDK가 있으면 덮어쓰지 않고 그대로 사용한다', async () => {
      const existing = createSdkMock();
      setSdk(existing);

      await expect(bundled.loadNachocode('test-key')).resolves.toBe(existing);
      expect(existing.initAsync).toHaveBeenCalledTimes(1);
    });

    test('apiKey가 없으면 SDK를 실행하지 않고 거부한다', async () => {
      await expect(bundled.loadNachocode('')).rejects.toThrow(
        '[Nachocode] apiKey is required but was not provided.'
      );
      expect(window.Nachocode).toBeUndefined();
    });

    test('기본 엔트리의 loadNachocode 와 로드 결과를 공유한다', async () => {
      const sdk = await bundled.loadNachocode('test-key');

      await expect(index.loadNachocode('test-key')).resolves.toBe(sdk);
      expect(document.querySelectorAll('script')).toHaveLength(0);
    });
  });

  // 컴포넌트·훅은 테스트 도구와 같은 React 인스턴스를 써야 하므로,
  // `jest.resetModules()` 이전에 불러온 모듈(파일 상단 import)을 사용한다.
  describe('NachoProvider', () => {
    test('포함된 SDK를 Context로 제공하고, 기본 엔트리의 훅으로도 읽을 수 있다', async () => {
      const TestComponent = () => {
        const { isLoading, isError, error, Nachocode } = useNachocodeContext();

        if (isLoading) return <p>Loading...</p>;
        if (isError) return <p>Error: {error.message}</p>;
        return <p>Loaded v{Nachocode.env.getSDKVersion()}</p>;
      };

      render(
        <NachoProvider apiKey="test-key">
          <TestComponent />
        </NachoProvider>
      );

      expect(
        await screen.findByText(`Loaded v${LATEST_VERSION}`)
      ).toBeInTheDocument();
      expect(document.querySelectorAll('script')).toHaveLength(0);
    });
  });

  describe('useNachocode', () => {
    test('포함된 SDK를 반환한다', async () => {
      const TestComponent = () => {
        const { Nachocode } = useNachocode('test-key');

        return <p>{Nachocode ? 'Loaded' : 'Loading...'}</p>;
      };

      render(<TestComponent />);

      expect(await screen.findByText('Loaded')).toBeInTheDocument();
      expect(document.querySelectorAll('script')).toHaveLength(0);
    });
  });
});
