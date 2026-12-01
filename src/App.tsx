import { Suspense, lazy, useState } from 'react';
import { RetroComputerV2 } from '@/components/RetroComputerV2';
import { CookieNotice } from '@/components/CookieNotice';

const LegacyV1Page = lazy(() => import('./LegacyV1Page'));

function App() {
  const [version, setVersion] = useState<'v1' | 'v2'>('v2');

  return (
    <>
      {version === 'v2' ? (
        <RetroComputerV2 onSwitchVersion={() => setVersion('v1')} />
      ) : (
        <Suspense fallback={<div className="min-h-screen bg-[#FEF9F4]" />}>
          <LegacyV1Page onSwitchToV2={() => setVersion('v2')} />
        </Suspense>
      )}
      <CookieNotice />
    </>
  );
}

export default App;
