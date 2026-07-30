/**
 * SafeTube landing page configuration.
 * Update GOOGLE_PLAY_URL before Play Store publication.
 */
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.safetube.app";

const APP_FACTS = {
  name: "SafeTube",
  packageName: "com.safetube.app",
  version: "1.0.0",
  minSdk: 24,
  targetSdk: 35,
  supportEmail: "safetubeua@gmail.com",
  siteUrl: "https://safetube.dev",
  collectsPersonalData: false,
  sharesPersonalData: false,
  usesAnalytics: false,
  usesAdvertising: false,
  usesMlKitTranslate: true,
  requiredPermissions: [
    {
      id: "INTERNET",
      uk: "Потрібен для завантаження відеоконтенту через WebView.",
      en: "Required to load video content through the WebView.",
    },
    {
      id: "RECORD_AUDIO",
      uk: "Використовується для голосового пошуку, коли ви його обираєте; доступ до мікрофона запитується під час використання.",
      en: "Used for voice search when you choose it; microphone access is requested at runtime.",
    },
  ],
};

const LANGUAGE_STORAGE_KEY = "safetube_language";
