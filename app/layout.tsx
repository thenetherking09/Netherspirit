import type { ReactNode } from "react";

export const metadata = { title: "NetherSpirit Bot", description: "Netherworld Castle Telegram webhook service" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
