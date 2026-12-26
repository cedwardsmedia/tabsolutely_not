const siteLabel = document.getElementById("site");
const toggle = document.getElementById("enabled");
const status = document.getElementById("status");

async function getCurrentHost() {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url) return null;
  try {
    const url = new URL(tab.url);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    return url.hostname.toLowerCase();
  } catch {
    return null;
  }
}

async function initialize() {
  const host = await getCurrentHost();
  if (!host) {
    siteLabel.textContent = "This page does not support site settings.";
    status.textContent = "Open a regular website to change its setting.";
    return;
  }

  siteLabel.textContent = host;
  const { enabledHosts = [] } = await browser.storage.local.get("enabledHosts");
  toggle.checked = enabledHosts.includes(host);
  toggle.disabled = false;

  toggle.addEventListener("change", async () => {
    toggle.disabled = true;
    const { enabledHosts: current = [] } = await browser.storage.local.get("enabledHosts");
    const next = new Set(current);
    if (toggle.checked) next.add(host);
    else next.delete(host);
    await browser.storage.local.set({ enabledHosts: [...next].sort() });
    status.textContent = toggle.checked ? "Enabled for this host." : "Disabled for this host.";
    toggle.disabled = false;
  });
}

initialize().catch(() => {
  siteLabel.textContent = "Could not read this site.";
  status.textContent = "The extension could not load its setting.";
});
