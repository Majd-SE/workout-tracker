const APP_ID = '033d535b-c378-4037-9db2-d10cd87154f9';

if (process.argv[2] === 'check') {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Amman',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date()).reduce((result, part) => {
    result[part.type] = part.value;
    return result;
  }, {});
  const minuteOfDay = Number(parts.hour) * 60 + Number(parts.minute);
  const slots = [420, 525, 630, 735, 840, 945, 1050, 1155, 1260, 1365, 30];
  const slot = slots.find((minute) => minuteOfDay >= minute && minuteOfDay - minute <= 14);
  const output = process.env.GITHUB_OUTPUT;
  if (!output) throw new Error('GITHUB_OUTPUT is not set.');
  if (slot === undefined) {
    await import('node:fs/promises').then(({ appendFile }) => appendFile(output, 'due=false\n'));
  } else {
    const slotLabel = `${String(Math.floor(slot / 60)).padStart(2, '0')}${String(slot % 60).padStart(2, '0')}`;
    const key = `water-${parts.year}${parts.month}${parts.day}-${slotLabel}`;
    await import('node:fs/promises').then(({ appendFile }) => appendFile(output, `due=true\nkey=${key}\n`));
  }
  process.exit(0);
}
if (process.argv[2] !== 'send') {
  throw new Error('Usage: node tools/send-water-reminder.mjs check|send');
}

const apiKey = process.env.ONESIGNAL_REST_API_KEY;
if (!apiKey) throw new Error('Missing GitHub Actions secret: ONESIGNAL_REST_API_KEY');

const response = await fetch('https://api.onesignal.com/notifications', {
  method: 'POST',
  headers: {
    Authorization: `Key ${apiKey}`,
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
  throw new Error(`OneSignal accepted the request but found no subscribed devices: ${JSON.stringify(result)}`);
}
const { mkdir, writeFile } = await import('node:fs/promises');
await mkdir('.water-reminder-marker', { recursive: true });
await writeFile('.water-reminder-marker/sent', `${new Date().toISOString()}\n`);
console.log(`Water reminder sent. Message ID: ${result.id}`);
