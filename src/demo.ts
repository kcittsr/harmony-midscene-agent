import 'dotenv/config';
import { agentFromHdcDevice } from '@midscene/harmony';

// Smoke test: connect to the first HDC device, open Settings, scroll once.
// Usage: npm run demo
const agent = await agentFromHdcDevice(undefined, {
  aiActionContext:
    'This is a HarmonyOS NEXT device (HarmonyOS 7). The system language is Chinese. Be conservative: do not confirm purchases, payments or deletions.',
});

await agent.aiAct('打开系统设置，向下滚动一屏');
const title = await agent.aiQuery('当前页面标题是什么？用一句话回答');
console.log('Page:', title);
await agent.destroy();
