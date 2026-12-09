import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "site");
const REPO = "https://github.com/11010tianyi/awesome-ai-video-editing";

const PAGES = [
  { group: "项目总览", src: "README.md", out: "index.html" },
  { group: "学习文档", src: "docs/AI电影短剧制作学习文档.md" },
  { group: "相关性资源集", src: "相关性资源集/AI剪辑提效_全网高相关性项目清单.md" },
  { group: "相关性资源集", src: "相关性资源集/程序化视频生成_全网高相关性项目清单.md" },
  { group: "相关性资源集", src: "相关性资源集/AI剪辑提效vs程序化视频生成.md" },
  { group: "可运行示例", src: "demo/remotion/README.md" },
  { group: "可运行示例", src: "demo/remotion/最小知识集学习手册.md" },
  { group: "可运行示例", src: "demo/hyperframes/README.md" },
  { group: "可运行示例", src: "demo/hyperframes/最小知识集学习手册.md" },
];

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function outputFor(repoPath) {
  const norm = repoPath.replaceAll("\\", "/");
  if (norm === "README.md") return "index.html";
  if (norm.endsWith(".md")) return norm.slice(0, -3) + ".html";
  return null;
}

function extractTitle(markdown) {
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const heading = line.match(/^#\s+(.+?)\s*$/);
    if (heading) return heading[1].trim();
  }
  for (const line of markdown.split("\n")) {
    const text = line.trim();
    if (text && !text.startsWith(">") && text !== "---") return text;
  }
  return "Untitled";
}

function extractTagline(readme) {
  const match = readme.match(/^>\s*(.+)$/m);
  if (!match) throw new Error("README is missing the opening tagline");
  return match[1].trim();
}

function rewriteHref(href, fromRepoPath) {
  if (!href || href.startsWith("#") || /^(https?:|mailto:|tel:)/i.test(href)) return href;
  const hashAt = href.indexOf("#");
  const hash = hashAt >= 0 ? href.slice(hashAt) : "";
  const raw = hashAt >= 0 ? href.slice(0, hashAt) : href;
  if (!raw.endsWith(".md")) return href;
  let decoded = raw;
  try {
    decoded = decodeURI(raw);
  } catch {
    decoded = raw;
  }
  const abs = path.posix.normalize(path.posix.join(path.posix.dirname(fromRepoPath), decoded));
  if (!fs.existsSync(path.join(ROOT, abs))) {
    throw new Error(`${fromRepoPath} links to missing ${abs}`);
  }
  const target = outputFor(abs);
  const fromOut = outputFor(fromRepoPath);
  let rel = path.posix.relative(path.posix.dirname(fromOut), target);
  if (!rel) rel = path.posix.basename(target);
  return rel + hash;
}

function renderMarkdown(markdown, fromRepoPath) {
  const slugs = new Map();
  const marked = new Marked({ gfm: true, breaks: false });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const plain = tokens.map((token) => token.raw ?? token.text ?? "").join("");
        let slug = plain
          .trim()
          .toLowerCase()
          .replace(/<[^>]+>/g, "")
          .replace(/[^\p{L}\p{N}\s-]/gu, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-")
          .replace(/^-|-$/g, "");
        if (!slug) slug = "section";
        const seen = slugs.get(slug) ?? 0;
        slugs.set(slug, seen + 1);
        const id = seen === 0 ? slug : `${slug}-${seen}`;
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        let text = this.parser.parseInline(tokens);
        const raw = tokens.map((token) => token.raw ?? token.text ?? "").join("");
        const url = rewriteHref(href ?? "", fromRepoPath);
        const hrefFile = (href ?? "").split("#")[0].split("/").pop();
        if (hrefFile.endsWith(".md") && (raw === hrefFile || raw.endsWith(`/${hrefFile}`) || raw.endsWith(hrefFile))) {
          text = text.replace(/\.md(?=<\/|$)/, ".html");
        }
        const titleAttr = title ? ` title="${esc(title)}"` : "";
        const external = /^https?:/i.test(url);
        const extra = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${esc(url)}"${titleAttr}${extra}>${text}</a>`;
      },
      html({ text }) {
        return esc(text);
      },
    },
  });
  const html = marked.parse(markdown);
  return html.replaceAll("<table>", '<div class="table-scroll"><table>').replaceAll("</table>", "</table></div>");
}

function relativeTo(fromOut, target) {
  let rel = path.posix.relative(path.posix.dirname(fromOut), target);
  if (!rel) rel = path.posix.basename(target);
  return rel;
}

function pageHtml({ title, tagline, nav, sourceHref, sourceLabel, body, cssHref }) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(tagline)}">
  <link rel="stylesheet" href="${esc(cssHref)}">
</head>
<body>
  <a class="skip" href="#content">跳到正文</a>
  <div class="layout">
    <header class="sidebar">
      <a class="brand" href="${esc(nav.find((item) => item.out === "index.html").href)}">Awesome AI Video Editing</a>
      <p class="tagline">${esc(tagline)}</p>
      <nav aria-label="目录">
${nav
  .map((item, index) => {
    const label = index === 0 || item.group !== nav[index - 1].group ? `        <p class="nav-label">${esc(item.group)}</p>\n` : "";
    const current = item.current ? ' aria-current="page"' : "";
    return `${label}        <a href="${esc(item.href)}"${current}>${esc(item.label)}</a>`;
  })
  .join("\n")}
      </nav>
    </header>
    <div class="sheet">
      <main id="content">
        <p class="source">原文 <a href="${esc(sourceHref)}">${esc(sourceLabel)}</a></p>
${body}
        <footer>
          <p>本页文字来自仓库 Markdown，由发布流程原样转成网页。<a href="${REPO}">awesome-ai-video-editing</a></p>
        </footer>
      </main>
    </div>
  </div>
</body>
</html>
`;
}

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const loaded = PAGES.map((page) => {
    const markdown = fs.readFileSync(path.join(ROOT, page.src), "utf8");
    const out = page.out ?? outputFor(page.src);
    return { ...page, out, markdown, label: extractTitle(markdown) };
  });
  const tagline = extractTagline(loaded[0].markdown);

  for (const page of loaded) {
    let body = renderMarkdown(page.markdown, page.src);
    if (page.src === "相关性资源集/AI剪辑提效vs程序化视频生成.md") {
      body += `
<figure class="diagram">
  <img src="AI剪辑提效vs程序化视频生成.png" alt="对比可视化图">
  <figcaption>对比可视化图</figcaption>
</figure>
`;
    }
    const nav = loaded.map((item) => ({
      group: item.group,
      out: item.out,
      label: item.label,
      href: relativeTo(page.out, item.out),
      current: item.out === page.out,
    }));
    const title = page.src === "README.md" ? "Awesome AI Video Editing" : `${page.label} · Awesome AI Video Editing`;
    const html = pageHtml({
      title,
      tagline,
      nav,
      sourceHref: `${REPO}/blob/main/${encodeURI(page.src)}`,
      sourceLabel: page.src,
      body,
      cssHref: relativeTo(page.out, "assets/site.css"),
    });
    const dest = path.join(OUT, page.out);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, html);
  }

  fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });
  fs.copyFileSync(path.join(ROOT, "pages/site.css"), path.join(OUT, "assets/site.css"));
  fs.copyFileSync(
    path.join(ROOT, "相关性资源集/AI剪辑提效vs程序化视频生成.png"),
    path.join(OUT, "相关性资源集/AI剪辑提效vs程序化视频生成.png"),
  );
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

  const index = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
  const required = [
    ["index.html", "Awesome AI Video Editing"],
    ["index.html", "MoneyPrinterTurbo"],
    ["index.html", "从「AI 剪辑提效」到「程序化视频生成」，双轨并行的视频生产力工具全景图谱"],
    ["index.html", "docs/AI电影短剧制作学习文档.html"],
    ["docs/AI电影短剧制作学习文档.html", "第 0 部分：先看地图"],
    ["docs/AI电影短剧制作学习文档.html", "完整电影 skill"],
    ["相关性资源集/AI剪辑提效_全网高相关性项目清单.html", "AI 剪辑提效— 全网高相关性项目集合"],
    ["相关性资源集/程序化视频生成_全网高相关性项目清单.html", "程序化视频生成（代码/数据驱动）— 全网高相关性项目集合"],
    ["相关性资源集/AI剪辑提效vs程序化视频生成.html", "生产范式"],
    ["相关性资源集/AI剪辑提效vs程序化视频生成.html", "对比可视化图"],
    ["demo/remotion/最小知识集学习手册.html", "MyScene"],
  ];
  for (const [file, phrase] of required) {
    const text = fs.readFileSync(path.join(OUT, file), "utf8");
    if (!text.includes(phrase)) throw new Error(`${file} is missing ${phrase}`);
  }
  if (!index.includes("<title>Awesome AI Video Editing</title>")) {
    throw new Error("homepage title is wrong");
  }
  if (!fs.existsSync(path.join(OUT, ".nojekyll"))) throw new Error("missing .nojekyll");
  if (fs.existsSync(path.join(OUT, "demo/hyperframes/src/index.html"))) {
    throw new Error("demo source was copied into the site");
  }
  console.log(`Wrote ${loaded.length} pages to ${OUT}`);
}

build();
