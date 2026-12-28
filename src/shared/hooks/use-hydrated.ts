'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** 서버가 그린 화면을 브라우저가 이어받은 뒤에 true가 된다. */
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
