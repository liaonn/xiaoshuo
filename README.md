# 纯静态 IPA 版本发布页（GitHub Pages）

这是一个零构建、纯静态的版本发布与下载页面，适合直接托管在 **GitHub** 仓库中，并用 **GitHub Pages** 部署访问。

## 目录结构

```text
.
├── index.html      # 纯静态网页（无外部框架/CDN依赖）
├── versions.json   # 应用信息与全部版本记录（更新时改这里）
├── files/          # 存放 .ipa 或其他发布包文件
└── README.md       # 使用说明
```

## 快速部署到 GitHub Pages

1. 在 GitHub 新建一个仓库（例如 `my-ipa-hub`），将本目录全部文件推送到 `main` 分支。
2. 进入仓库 **Settings → Pages**。
3. **Source** 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，点击 **Save**。
4. 等待 1~2 分钟，访问 `https://<你的用户名>.github.io/<仓库名>/` 即可看到页面。

## 后续如何发布新版本

只需两步：

1. **上传文件**：把新安装包（例如 `MyApp-v1.3.0.ipa`）放进 `files/` 文件夹。
2. **新增版本描述**：打开 `versions.json`，在 `"versions"` 数组**最前面**插入新版本对象：

```json
{
  "version": "1.3.0",
  "build": "130",
  "date": "2027-01-10",
  "channel": "stable",
  "title": "简要标题",
  "file": "MyApp-v1.3.0.ipa",
  "size": "19.1 MB",
  "minIOS": "15.0",
  "sha256": "填写文件的 SHA256 值",
  "changelog": [
    "更新内容 1",
    "更新内容 2"
  ]
}
```

> 小技巧：打开网页右上角的 **「版本配置生成器」**，可以直接在浏览器里拖入本地 `.ipa` 文件，自动计算文件名、文件大小和 SHA256，生成后一键复制或下载新的 `versions.json`！

如果你要把某个文件改放在 GitHub Releases 或外部对象存储，只需把 `"file"` 字段直接写成完整的 `https://...` 下载链接，网页会自动识别。

## 关于 GitHub 文件大小限制

- GitHub 普通仓库对单文件大小有 **50 MB 警告 / 100 MB 硬上限**。
- 如果你的 `.ipa` **大于 100 MB**，无法直接 commit 到 `files/` 目录，建议把大包上传到 **GitHub Releases**（单文件最高 2 GB，免费无流量扣费），再把下载链接填到 `versions.json` 的 `"file"` 字段中。
- 请勿在 GitHub 托管侵犯版权或未经授权的商业 `.ipa` 安装包，以免触发风控导致仓库或账号受限。
