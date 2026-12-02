/* Variáveis de ambiente do site. Ver .env.example. */
interface ImportMetaEnv {
  readonly PUBLIC_GA_ID?: string;
  readonly PUBLIC_GOOGLE_SITE_VERIFICATION?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
