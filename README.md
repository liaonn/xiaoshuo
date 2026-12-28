# 纯静态 IPA 版本发布页（Cloudflare Workers + GitHub）

网页通过 **Cloudflare Workers** 展示，源码和安装包放在 **GitHub** 仓库（`liaonn/xiaoshuo`）的 `files/` 目录下。

已内置 `.assetsignore` 排除 `files/`，因此 Cloudflare 部署时**只上传网页和 `versions.json`**，不会把安装包上传到 Cloudflare，**不受 25 MiB 单文件限制**。

## 目录结构

```text
.
├── index.html      # 纯静态网页（无外部框架/CDN依赖）
├── versions.json   # 应用信息与全部版本记录（更新时改这里）
├── wrangler.jsonc  # Cloudflare Workers 部署配置
├── .assetsignore   # 排除 files/，避免上传安装包到 Cloudflare
├── files/          # 存放 .ipa 或其他发布包文件
└── README.md       # 使用说明
```

## 部署到 Cloudflare Workers

1. 将解压后的**全部文件**（注意包含隐藏文件 `.assetsignore`）上传到 GitHub 仓库 `liaonn/xiaoshuo` 根目录（**仓库需设为 Public 公开**，`raw.githubusercontent.com` 直链才能免登录下载）。
2. 在 Cloudflare Workers 部署界面直接保持默认设置即可：
   - **构建命令**：留空
   - **部署命令**：`npx wrangler deploy`
   - **预览命令**：`npx wrangler preview`
3. 点击 **部署**。

## 后续如何更新版本

1. 把新安装包（例如 `MyApp-v1.3.0.ipa`）放进 GitHub 仓库的 `files/` 文件夹。
2. 打开网页右上角 **「版本配置生成器」**，拖入本地安装包自动算出大小和 SHA256，复制 JSON 插入 `versions.json` 的 `"versions"` 数组最前面（或直接下载覆盖 `versions.json`）。
3. 提交推送后 Cloudflare 会自动重新部署网页，下载链接会自动指向：
   `https://raw.githubusercontent.com/liaonn/xiaoshuo/main/files/<文件名>`

> 注意：如果仓库默认分支不是 `main`（例如是 `master`），把 `versions.json` 中 `filesDir` 里的 `main` 改为对应分支名即可。如果某个 `.ipa` 超过 GitHub 普通仓库 **100 MB** 上限，可改传至 GitHub Releases 并在 `file` 字段填完整 `https://` 链接。
