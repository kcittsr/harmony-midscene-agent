# harmony-midscene-agent

在**纯血鸿蒙（HarmonyOS NEXT / 鸿蒙 7）**上用 AI 操作手机的工程骨架。

## 为什么不用 Pinky

Pinky 这类安卓方案靠手机端的**无障碍服务**操作手机。纯血鸿蒙上安卓应用跑在兼容环境里，系统直接拒绝给它无障碍权限（实测设备：华为 nova 15 Ultra，HarmonyOS 7.0.0，点开启弹「为保障您的隐私安全，应用暂不支持获取系统无障碍权限」，无任何开关可放行；Pinky 仓库相关 Issue：#33、#290）。

## 这条路线为什么能走

Midscene.js 官方提供 `@midscene/harmony`，通过鸿蒙官方调试通道 **HDC** 从电脑端控制设备：

- AI 跑在电脑上（截图 → 视觉模型定位 → 点击/滑动/输入），手机端不需要无障碍服务
- 手机只需开**开发者模式 + USB 调试**，数据线连电脑
- 官方文档：https://www.midscenejs.com （HarmonyOS JavaScript SDK / Get started: HarmonyOS）

## 前置条件

电脑（Windows）：
1. Node.js ≥ 20.19
2. HDC：随 DevEco Studio 自带，或装独立 HarmonyOS Command Line Tools；`hdc version` 能输出版本号
3. 一个带视觉定位能力的模型 API Key（`.env` 里配，参考 `.env.example`；OpenRouter 等 OpenAI 兼容接口可用）

手机：
1. 设置 → 关于手机 → 连点软件版本 7 次，开开发者模式
2. 开发者选项里打开 **USB 调试**
3. 数据线连电脑，手机上弹「允许 USB 调试」时点允许
4. 电脑上 `hdc list targets` 能看到设备

## 运行

```bash
npm install
cp .env.example .env   # 填入模型 Key 等
npm run demo           # 冒烟测试：打开设置、滚动一屏、读页面标题
npm run task -- "打开抖音，看一下最新一条作品的点赞数"   # 自然语言任务
```

**选设备**：默认自动使用第一个连上的设备。同时连了多台（或想固定用模拟器）时，
在 `.env` 里设置 `HDC_TARGET`（值就是 `hdc list targets` 输出的那一行，
真机无线调试先 `hdc tconn 手机IP:端口` 再填 `IP:端口`），见 `.env.example` 注释。

## 模拟器模式

没有真机在手边、或想先练手时，可以连 **DevEco Studio 官方模拟器**——
对 HDC 来说它和真机是同一种 target，本工程零改动支持：
在 `.env` 里把 `HDC_TARGET` 填成模拟器的那一行（如 `127.0.0.1:5555`）即可。

分步图文说明（建模拟器、**关快照改冷启动**、找 target）见
[scripts/setup-emulator.md](scripts/setup-emulator.md)。

定位：**模拟器是练兵场**——调任务、试流程随便造；
涉及真实账号（抖音、微信等）的任务仍然走真机，别在模拟器上登你的主账号折腾。

## 安全口径

- `.env` 不进仓库（已在 .gitignore）；Key 只存本机
- 任务脚本内置约束：不输密码/验证码、不确认付款与购买，遇到这类步骤停下报告
- 验证码、支付类动作永远由机主本人完成

## 实测记录

**2026-12-07 真机跑通**（Windows 电脑 + 独立 hdc 3.1.0e + Node v22）：

- 设备：华为 nova 15 Ultra（SLY-AL00），HarmonyOS 7.0.0
- 连接：USB 直连时系统能看到设备但 hdc 未能枚举，改走**无线调试**
  （`hdc tconn`）后状态 Connected，`param get` 正确读出设备型号
- 模型：经 OpenRouter 调 qwen3-vl 系列视觉模型（`MIDSCENE_MODEL_FAMILY=qwen3-vl`）
- `npm run demo` 实跑成功：AI 在真机上执行「打开系统设置，向下滚动一屏」，
  `aiQuery` 正确读出当前页面为「开发者选项」；执行前后截屏对比确认页面确实滚动
- 结论：这条路线在纯血鸿蒙 7 真机上端到端可用（看屏 / 点按 / 滑动 / 输入）

## 状态

- 真机路线已实测跑通（见上）；模拟器模式已在代码与文档层支持
  （`HDC_TARGET` 指定 target + [模拟器搭建说明](scripts/setup-emulator.md)），
  待在 DevEco 模拟器上做一次同样的 demo 验证后补记。
