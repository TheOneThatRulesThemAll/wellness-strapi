//@ts-nocheck
import logo from "./extensions/logo.png";
import favicon from "./extensions/favicon.ico";
import { theme } from "./extensions/theme.json";

export default {
  config: {
    locales: [
      // 'ar',
      // 'fr',
      // 'cs',
      // 'de',
      // 'dk',
      // 'es',
      // 'he',
      // 'id',
      // 'it',
      // 'ja',
      // 'ko',
      // 'ms',
      // 'nl',
      // 'no',
      // 'pl',
      // 'pt-BR',
      // 'pt',
      // 'ru',
      // 'sk',
      // 'sv',
      // 'th',
      // 'tr',
      // 'uk',
      // 'vi',
      // 'zh-Hans',
      // 'zh',
    ],
    auth: {
      logo,
    },
    menu: {
      logo,
    },
    head: {
      favicon,
    },
    translations: {
      en: {
        "Auth.form.welcome.title": "Wellness Magazine",
        "Auth.form.welcome.subtitle": "Log in into your Wellness Magazine account",
        "app.components.LeftMenu.navbrand.title": "Wellness Magazine Dashboard",
      },
    },
    theme,
  },
  bootstrap(app) {
    const setStrapiTheme = () => {
      const LIGHT_THEME = "light";
      const DARK_THEME = "dark";

      const themeKey = "STRAPI_THEME";
      const forceSetKey = "STRAPI_THEME_FORCE_CHANGE";
      const defaultTheme = LIGHT_THEME;

      const currentTheme: string | null = localStorage.getItem(themeKey);
      const currentForceSetKey: string | null =
        localStorage.getItem(forceSetKey);

      // If no theme at all
      if (!currentTheme) {
        localStorage.setItem(themeKey, defaultTheme);
        return;
      }

      // To force change all current users from dark to light theme ( ONCE )
      if (!currentForceSetKey && currentTheme === DARK_THEME) {
        localStorage.setItem(themeKey, defaultTheme);
        localStorage.setItem(forceSetKey, "true");
      }
    };
    document.title = "Wellness Magazine Admin";
  },
};
