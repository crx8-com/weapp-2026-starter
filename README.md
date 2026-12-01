# weapp-2026-starter

> 当前基座版本：`v1.0.1` · 合规规则同步日期：`2026-12-01`

> **2026 微信小程序合规过审极简脚手架** · 由 [WeApp8 (weapp8.com)](https://weapp8.com) 开源维护

开箱即用的原生微信小程序基座，内置提审最容易踩坑的合规与变现基础设施：

- **标准官方隐私授权弹窗组件**（`components/privacy-popup`）：基于 `wx.onNeedPrivacyAuthorization` 与 `open-type="agreePrivacyAuthorization"`，避免调用隐私 API 被拒。
- **iOS 虚拟支付自动隔离工具**（`utils/platform.js`）：自动识别 `sys.platform === 'ios'`，防止提审因苹果虚拟支付红线被驳回。
- **流量主激励视频防刷封装**（`utils/ad-manager.js`）：统一处理广告实例复用、加载失败降级与完整观看校验。
- **零废弃 API**：完全移除 `getUserProfile`、`getLocation` 等高危/废弃接口。

---

## 快速开始

1. 使用 **微信开发者工具** 导入本项目目录 `weapp-2026-starter`。
2. 在 `project.config.json` 中将 `appid` 替换为你的小程序 AppID。
3. 提审前建议配合以下在线工具自查（零上传，纯本地运行）：
   - **提审前代码合规体检**：[https://weapp8.com/tools/preflight](https://weapp8.com/tools/preflight)
   - **《用户隐私保护指引》一键生成**：[https://weapp8.com/tools/privacy](https://weapp8.com/tools/privacy)
   - **5:4 分享图 & 144×144 头像裁切**：[https://weapp8.com/tools/cropper](https://weapp8.com/tools/cropper)
   - **50 个类目资质速查 & 35 条驳回申诉词典**：[https://weapp8.com/categories](https://weapp8.com/categories)
