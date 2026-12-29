# ChintCad · CAD 插件下载

选择你使用的 Windows 插件。下方链接始终指向最新正式版，收藏后无需随版本号更换。

| 安装包 | 加速下载 | GitHub 直连 |
| --- | --- | --- |
| 光伏星 CAD 插件 | [下载光伏星](https://gh-proxy.org/https://github.com/mengchangma/ChintCad/releases/latest/download/GuangFuXing-CAD.exe) | [GuangFuXing-CAD.exe](https://github.com/mengchangma/ChintCad/releases/latest/download/GuangFuXing-CAD.exe) |
| 正泰安能 CAD 插件 | [下载安能](https://gh-proxy.org/https://github.com/mengchangma/ChintCad/releases/latest/download/AnNeng-CAD.exe) | [AnNeng-CAD.exe](https://github.com/mengchangma/ChintCad/releases/latest/download/AnNeng-CAD.exe) |

[统一下载页](https://mengchangma.github.io/ChintCad/) · [最新正式版及校验值](https://github.com/mengchangma/ChintCad/releases/latest) · [全部版本](https://github.com/mengchangma/ChintCad/releases)

加速下载由第三方 [GH-Proxy](https://gh-proxy.com/terms) 提供。新版本发布后，代理缓存可能稍有延迟。请核对文件的数字签名和 GitHub 原站公布的 SHA-256。版本不一致时请改用 GitHub 直连。

### 如何核对文件

在下载目录打开终端，把文件名换成实际下载的文件。将结果与原站同一版本、同一文件的 SHA-256 逐位比较。如果不一致，请不要运行。

| 系统 | 命令 |
| --- | --- |
| Windows PowerShell | `Get-FileHash -Algorithm SHA256 -LiteralPath '.\setup.exe'` |
| macOS | `shasum -a 256 ./setup.dmg` |
| Linux | `sha256sum ./setup.AppImage` |

### 发布说明

1. 在[新建 Release](https://github.com/mengchangma/ChintCad/releases/new) 中填写新标签和更新内容。版本号写在标签和说明里。
2. **每个正式版都要附上两个文件**，名称和大小写固定为 `GuangFuXing-CAD.exe` 和 `AnNeng-CAD.exe`。即使只更新一款，也要同时附上另一款的现行安装包，否则缺失的链接会返回 404。
3. 在草稿中核对两款产品、版本、签名和 SHA-256。确认无误后勾选 **Set as the latest release** 并发布。测试版勾选 **Set as a pre-release**，不会替换固定链接指向的正式版。
4. 以未登录状态分别测试四个下载入口。保留历史版本，以便用户按标签下载旧版。
