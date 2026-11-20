import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** True after hydration on the client, false during server render. Replaces the `setMounted` effect pattern. */
export const useMounted = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
