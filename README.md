# 软件安装包

**[打开下载页](https://mengchangma.github.io/app-releases/)**　·　[国内加速入口（GH-Proxy）](https://gh-proxy.com/https://github.com/mengchangma/app-releases/releases)　·　[GitHub 全部版本](https://github.com/mengchangma/app-releases/releases)

下载页会列出最新正式版的附件。选择对应系统的文件，点击「加速下载」或「GitHub 直连」。如果 GitHub 打不开，可以直接使用上方的国内加速入口，在 GH-Proxy 页面选择版本和文件。

国内加速由第三方 [GH-Proxy](https://gh-proxy.com/terms) 提供。文件加速使用 `gh-proxy.org`，版本选择页使用 `gh-proxy.com`。速度取决于网络和缓存情况。请通过 GitHub 原站核对 SHA-256 和发布者签名。不要把私有链接或访问令牌发给代理。

### 如何核对文件

在下载目录打开终端，把文件名换成实际下载的文件。将结果与原站同一版本、同一文件的 SHA-256 逐位比较。如果不一致，请不要运行。

| 系统 | 命令 |
| --- | --- |
| Windows PowerShell | `Get-FileHash -Algorithm SHA256 -LiteralPath '.\setup.exe'` |
| macOS | `shasum -a 256 ./setup.dmg` |
| Linux | `sha256sum ./setup.AppImage` |

### 发布说明

1. 在 [新建 Release](https://github.com/mengchangma/app-releases/releases/new) 中创建版本标签，例如 `v1.0.0`，填写标题和更新内容。
2. 将允许公开分发的安装包拖到附件区。发布前检查签名、文件名和版本，确认不含密钥或内部配置。每个附件需小于 2 GiB。
3. 正式版勾选 **Set as the latest release** 并发布。下载页自动读取最新正式版，支持文件名带版本号。预发布版和历史版本可在全部版本中找到。
4. 用未登录的浏览器分别测试加速和直连，检查两份文件的 SHA-256 与发布前一致。需要修复时请使用新版本号。

下载页从 GitHub 的公开 API 获取附件信息，原站请求失败时会尝试 GH-Proxy。仅从 GitHub 原站直接获取的校验值会在下载页展示。安装包存放在 Releases，下载页无需保存安装包或配置密钥。
