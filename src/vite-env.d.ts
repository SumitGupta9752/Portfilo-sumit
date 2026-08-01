/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Declare @fontsource modules to suppress TypeScript 2882 errors
declare module "@fontsource-variable/syne";
declare module "@fontsource-variable/manrope";
declare module "@fontsource/instrument-serif/latin-400.css";
declare module "@fontsource/instrument-serif/latin-400-italic.css";
declare module "@fontsource/space-mono/latin-400.css";
declare module "@fontsource/space-mono/latin-700.css";
