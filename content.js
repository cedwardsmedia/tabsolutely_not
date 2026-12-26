(() => {
  const host = window.location.hostname.toLowerCase();
  if (!host) return;

  const removeBlankTargets = (root) => {
    if (root.nodeType === Node.ELEMENT_NODE && root.matches("a[target], area[target]")) {
      clean(root);
    }
    if (root.querySelectorAll) {
      root.querySelectorAll("a[target], area[target]").forEach(clean);
    }
  };

  const clean = (link) => {
    const target = link.getAttribute("target");
    if (target && ["blank", "_blank"].includes(target.trim().toLowerCase())) {
      link.removeAttribute("target");
    }
  };

  const apply = (enabled) => {
    if (!enabled) {
      observer?.disconnect();
      observer = undefined;
      return;
    }
    removeBlankTargets(document);
    if (!observer) {
      observer = new MutationObserver((records) => {
        for (const record of records) {
          if (record.type === "attributes") clean(record.target);
          for (const node of record.addedNodes) removeBlankTargets(node);
        }
      });
      observer.observe(document, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["target"]
      });
    }
  };

  let observer;
  const readEnabled = () => browser.storage.local.get("enabledHosts").then(({ enabledHosts = [] }) => {
    apply(enabledHosts.includes(host));
  });

  readEnabled();
  browser.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.enabledHosts) {
      apply((changes.enabledHosts.newValue || []).includes(host));
    }
  });
})();
