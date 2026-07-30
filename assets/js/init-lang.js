(function () {
  var pageKey = document.documentElement.getAttribute("data-page") || "index";
  var language = applyTranslations(resolveLanguage(), pageKey);
  renderFeatureCards(language);
  renderHowItWorks(language);
  renderFaq(language);
  renderLegalSections(language, "privacyPage", "privacy-sections");
  renderLegalSections(language, "termsPage", "terms-sections");
  updatePlayStoreLinks(language);
  buildJsonLd(language);
})();
