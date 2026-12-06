/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AMAZON_ASSOCIATE_TAG?: string;
  readonly VITE_APPLE_AFFILIATE_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}