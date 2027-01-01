const APP_ID = '033d535b-c378-4037-9db2-d10cd87154f9';
const TIME_ZONE = 'Asia/Amman';
const REMINDER_MINUTES = new Set([
  7 * 60,
  8 * 60 + 45,
  10 * 60 + 30,
  12 * 60 + 15,
  14 * 60,
  15 * 60 + 45,
  17 * 60 + 30,
  19 * 60 + 15,
  21 * 60,
  22 * 60 + 45,
  30,
]);

function localClock(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return {
    hour: Number(values.hour),
    minute: Number(values.minute),
    minuteOfDay: Number(values.hour) * 60 + Number(values.minute),
  };
}

export default {
  async fetch() {
    return new Response('Mochi water reminder worker is active.');
  },

  async scheduled(controller, env) {
    const scheduledAt = new Date(controller.scheduledTime);
    const scheduledClock = localClock(scheduledAt);
    if (!REMINDER_MINUTES.has(scheduledClock.minuteOfDay)) {
      console.log(`No reminder scheduled at ${scheduledClock.hour}:${scheduledClock.minute}.`);
      return;
    }

    // If Cloudflare starts this run late, skip it instead of sending outside
    // the requested time or during the quiet window.
    const delayMs = Date.now() - controller.scheduledTime;
    if (delayMs > 14 * 60 * 1000) {
      console.log(`Skipped late reminder (${Math.round(delayMs / 60000)} minutes).`);
      return;
    }
    const actualClock = localClock(new Date());
    if (actualClock.hour >= 2 && actualClock.hour < 7) {
      console.log('Skipped reminder during quiet hours.');
      return;
    }

    if (!env.ONESIGNAL_REST_API_KEY) {
      throw new Error('Missing Worker secret: ONESIGNAL_REST_API_KEY');
    }

    const response = await fetch('https://api.onesignal.com/notifications', {
      method: 'POST',
      headers: {
        Authorization: `Key ${env.ONESIGNAL_REST_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        app_id: APP_ID,
        target_channel: 'push',
        included_segments: ['Subscribed Users'],
        headings: { ar: 'تذكير المي 💧' },
        contents: { ar: 'موتشي بتذكّرك تشرب مي. خذلك كم رشفة 💧' },
        url: 'https://majd-se.github.io/workout-tracker/',
      }),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(`OneSignal rejected the reminder (${response.status}): ${JSON.stringify(result)}`);
    }
    if (!result.id) {
      throw new Error(`OneSignal found no subscribed devices: ${JSON.stringify(result)}`);
    }
    console.log(`Water reminder sent. Message ID: ${result.id}`);
  },
};
