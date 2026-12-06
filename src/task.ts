import 'dotenv/config';
import { agentFromHdcDevice } from '@midscene/harmony';
import { resolveHdcTarget } from './target.js';

// Run one natural-language task passed on the command line:
//   npm run task -- "打开抖音创作者中心，看一下最新一条作品的数据"
const task = process.argv.slice(2).join(' ').trim();
if (!task) {
  console.error('Usage: npm run task -- "<task in natural language>"');
  process.exit(1);
}

// Target device: HDC_TARGET env var if set (real device or emulator),
// otherwise the first connected device.
const target = resolveHdcTarget();
console.log('HDC target:', target ?? '(first available device)');
const agent = await agentFromHdcDevice(target, {
  aiActionContext:
    'This is a HarmonyOS NEXT device (HarmonyOS 7). The system language is Chinese. Never enter passwords or verification codes, never confirm payments or purchases; stop and report instead.',
});

await agent.aiAct(task);
await agent.destroy();
