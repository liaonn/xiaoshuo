const UPSTREAM_BASE = "https://github.com/liaonn/xiaoshuo/raw/main/files/";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 自建下载反代路径：/dl/<文件名>
    if (url.pathname.startsWith("/dl/")) {
      const rawName = url.pathname.slice(4);
      let fileName;
      try {
        fileName = decodeURIComponent(rawName);
      } catch {
        return new Response("Invalid file name", { status: 400 });
      }

      // 防止路径穿越或空文件名
      if (!fileName || fileName.includes("/") || fileName.includes("\\") || fileName.includes("..")) {
        return new Response("Forbidden path", { status: 400 });
      }

      const targetUrl = UPSTREAM_BASE + encodeURIComponent(fileName);
      const upstreamHeaders = new Headers();
      const range = request.headers.get("Range");
      if (range) upstreamHeaders.set("Range", range);
      upstreamHeaders.set("User-Agent", "Mozilla/5.0 Cloudflare-Worker-Proxy");

      let upstreamResp;
      try {
        upstreamResp = await fetch(targetUrl, {
          method: request.method === "HEAD" ? "HEAD" : "GET",
          headers: upstreamHeaders,
          redirect: "follow"
        });
      } catch {
        return new Response("Upstream fetch failed", { status: 502 });
      }

      if (!upstreamResp.ok && upstreamResp.status !== 206) {
        return new Response("File not found or upstream error", { status: upstreamResp.status });
      }

      const respHeaders = new Headers();
      const contentType = upstreamResp.headers.get("Content-Type") || "application/octet-stream";
      respHeaders.set("Content-Type", contentType);
      respHeaders.set(
        "Content-Disposition",
        `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`
      );

      for (const h of ["Content-Length", "Content-Range", "Accept-Ranges", "ETag", "Last-Modified"]) {
        const val = upstreamResp.headers.get(h);
        if (val) respHeaders.set(h, val);
      }
      if (!respHeaders.has("Accept-Ranges")) {
        respHeaders.set("Accept-Ranges", "bytes");
      }
      respHeaders.set("Cache-Control", "public, max-age=3600");

      return new Response(request.method === "HEAD" ? null : upstreamResp.body, {
        status: upstreamResp.status,
        headers: respHeaders
      });
    }

    // 其他路径交回静态资源
    return env.ASSETS.fetch(request);
  }
};
