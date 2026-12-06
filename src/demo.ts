import 'dotenv/config';
import { agentFromHdcDevice } from '@midscene/harmony';
import { resolveHdcTarget } from './target.js';

// Smoke test: connect to an HDC device, open Settings, scroll once.
// Target: HDC_TARGET env var if set (real device or emulator),
// otherwise the first connected device.
// Usage: npm run demo
const target = resolveHdcTarget();
console.log('HDC target:', target ?? '(first available device)');
const agent = await agentFromHdcDevice(target, {
  aiActionContext:
    'This is a HarmonyOS NEXT device (HarmonyOS 7). The system language is Chinese. Be conservative: do not confirm purchases, payments or deletions.',
});

await agent.aiAct('打开系统设置，向下滚动一屏');
const title = await agent.aiQuery('当前页面标题是什么？用一句话回答');
console.log('Page:', title);
await agent.destroy();
