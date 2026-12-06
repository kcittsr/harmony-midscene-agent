# harmony-midscene-agent

在 **纯血鸿蒙（HarmonyOS NEXT / 鸿蒙 7）** 上用 AI 操作手机的工程骨架。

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

## 安全口径

- `.env` 不进仓库（已在 .gitignore）；Key 只存本机
- 任务脚本内置约束：不输密码/验证码、不确认付款与购买，遇到这类步骤停下报告
- 验证码、支付类动作永远由机主本人完成

## 状态

工程骨架已备；待真机（nova 15 Ultra + Windows 电脑）联调后更新实测记录。
