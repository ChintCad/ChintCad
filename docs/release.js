"use strict";

const repo = "mengchangma/app-releases";
const api = "https://api.github.com/repos/" + repo + "/releases/latest";
const originBase = "https://github.com/" + repo + "/releases/download/";
const proxy = "https://gh-proxy.com/";
const message = document.getElementById("status");

async function getRelease(base) {
  const response = await fetch(base + api, {
    credentials: "omit",
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(5500)
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Release service unavailable");
  const release = await response.json();
  if (release.draft !== false || release.prerelease !== false ||
      typeof release.tag_name !== "string" || !Array.isArray(release.assets)) {
    throw new Error("Unexpected release metadata");
  }
  return release;
}

// Never use a mirror-supplied URL or checksum as trusted release data.
function safeSegment(value) {
  return typeof value === "string" && value.length > 0 &&
    value !== "." && value !== ".." && !/[\/\\\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/u.test(value);
}

function addElement(parent, kind, text, className) {
  const element = document.createElement(kind);
  if (className) element.className = className;
  if (text) element.textContent = text;
  parent.append(element);
  return element;
}

function renderFile(asset, tag, direct) {
  if (!asset || asset.state !== "uploaded" || !safeSegment(asset.name) ||
      !Number.isSafeInteger(asset.size) || asset.size < 0) return false;
  const url = originBase + encodeURIComponent(tag) + "/" + encodeURIComponent(asset.name);
  const article = addElement(document.getElementById("files"), "article");
  const row = addElement(article, "div", "", "row");
  const file = addElement(row, "div", "", "file");
  addElement(file, "strong", asset.name);
  const size = asset.size < 1048576 ? asset.size.toLocaleString("zh-CN") + " 字节"
    : (asset.size / 1048576).toFixed(2) + " MiB";
  addElement(file, "span", size);
  const actions = addElement(row, "div", "", "actions");
  for (const [label, link] of [["加速下载", proxy + url], ["GitHub 直连", url]]) {
    const anchor = addElement(actions, "a", label);
    anchor.href = link;
    anchor.setAttribute("aria-label", label + " " + asset.name);
  }
  if (direct && typeof asset.digest === "string" && /^sha256:[a-f0-9]{64}$/i.test(asset.digest)) {
    const details = addElement(article, "details");
    addElement(details, "summary", "查看 SHA-256");
    addElement(details, "code", asset.digest.slice(7));
  }
  return true;
}

async function load() {
  let release;
  let direct = true;
  try {
    release = await getRelease("");
  } catch {
    direct = false;
    message.textContent = "原站连接较慢，正在尝试加速线路…";
    release = await getRelease(proxy);
  }
  if (release === null) {
    message.textContent = direct ? "暂无正式版。发布后，安装包会显示在这里。" :
      "加速线路暂无正式版信息，请通过下方入口查看。";
    return;
  }
  if (!safeSegment(release.tag_name)) throw new Error("Invalid tag");
  document.getElementById("version").textContent = release.tag_name;
  const count = release.assets.filter(asset => renderFile(asset, release.tag_name, direct)).length;
  if (!count) {
    message.textContent = "当前版本暂无可下载的附件，请查看全部版本。";
  } else {
    message.textContent = direct ? "请选择适合你设备的文件。" :
      "版本信息来自第三方 GH-Proxy，可能有延迟。请到 GitHub 原站确认版本和校验值。";
  }
}

load().catch(() => {
  message.textContent = "暂时无法获取安装包列表，请使用下方的国内加速入口或 GitHub 原站。";
});
