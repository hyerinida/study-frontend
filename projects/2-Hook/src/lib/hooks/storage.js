import { useState } from 'react';
import useDebounce from './debounce';

/**
 * `localStorage`에 데이터를 자동으로 동기화하는 커스텀 훅입니다.
 * 새로고침 후에도 상태를 유지하기 위하여 사용합니다.
 * @param {string} key
 * @param {unknown} initialValue
 */
export default function useStorageState(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored !== null ? JSON.parse(stored) : initialValue;
  });

  useDebounce(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, 500);

  return [value, setValue];
}
