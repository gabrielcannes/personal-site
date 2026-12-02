// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // O CSS fica num arquivo só, na ordem em que os componentes aparecem.
  build: { inlineStylesheets: 'never' },
});
