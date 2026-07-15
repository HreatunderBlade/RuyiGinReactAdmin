import { useMemo, useRef, useCallback, ReactNode } from 'react';

interface UseModalReturn {
  visible: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export function useModal(defaultVisible = false): UseModalReturn {
  const ref = useRef({ visible: defaultVisible, listeners: new Set<() => void>() });

  const notify = useCallback(() => {
    ref.current.listeners.forEach((fn) => fn());
  }, []);

  const [state, setState] = ref.current as unknown as [
    { visible: boolean },
    (s: { visible: boolean }) => void,
  ];

  return useMemo(
    () => ({
      get visible() {
        return ref.current.visible;
      },
      open: () => {
        ref.current.visible = true;
        notify();
      },
      close: () => {
        ref.current.visible = false;
        notify();
      },
      toggle: () => {
        ref.current.visible = !ref.current.visible;
        notify();
      },
    }),
    [notify],
  );
}
