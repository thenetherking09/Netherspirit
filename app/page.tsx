export const dynamic = "force-dynamic";

export default function StatusPage() {
  return <main style={{ fontFamily: "system-ui", maxWidth: 680, margin: "12vh auto", padding: 24 }}>
    <h1>NetherSpirit</h1>
    <p>Telegram webhook service is deployed.</p>
    <p>The webhook endpoint is available at <code>/api/telegram/webhook</code>.</p>
  </main>;
}
