import { CacheProvider } from "@emotion/react";
import type { EmotionCache } from "@emotion/cache";
import type { ReactNode } from "react";
import Background from "@/components/Background";

export default function Site({
  cache,
  children,
}: {
  cache: EmotionCache;
  children: ReactNode;
}) {
  return (
    <CacheProvider value={cache}>
      <Background />
      <main>{children}</main>
    </CacheProvider>
  );
}
