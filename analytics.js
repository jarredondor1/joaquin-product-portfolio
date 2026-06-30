function trackEvent(eventName, parameters = {}) {
  if (typeof window.gtag !== "function") return;
  window.gtag("event", eventName, {
    portfolio_area: "personal_portfolio",
    ...parameters,
  });
}

function getLinkLabel(link) {
  return link.dataset.analyticsLabel || link.textContent.trim() || link.href;
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link) return;

  const href = link.getAttribute("href") || "";
  const label = getLinkLabel(link);

  if (href.startsWith("mailto:")) {
    trackEvent("contact_click", {
      contact_type: "email",
    });
    return;
  }

  if (href.startsWith("tel:")) {
    trackEvent("contact_click", {
      contact_type: "phone",
    });
    return;
  }

  if (href.includes("joaquin-arredondo-cv-en.pdf")) {
    trackEvent("cv_download", {
      cv_language: "en",
      link_label: label,
    });
    return;
  }

  if (href.includes("joaquin-arredondo-cv-es.pdf")) {
    trackEvent("cv_download", {
      cv_language: "es",
      link_label: label,
    });
    return;
  }

  if (href.includes("linkedin.com")) {
    trackEvent("external_profile_click", {
      profile: "linkedin",
      link_label: label,
    });
    return;
  }

  if (href.includes("github.com")) {
    trackEvent("external_profile_click", {
      profile: "github",
      link_label: label,
    });
    return;
  }

  if (href.endsWith(".html") || href.includes(".html#")) {
    trackEvent("portfolio_case_click", {
      target_path: href,
      link_label: label,
    });
  }
});
