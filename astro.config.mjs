// @ts-check
import { defineConfig, envField } from 'astro/config';
import icon from 'astro-icon';
import sitemap from "@astrojs/sitemap"; 

// https://astro.build/config
export default defineConfig({
    site: 'https://oswwwaldo.com',
    integrations: [icon(), sitemap()],
    trailingSlash: 'never',    
    env: {
        schema: {
            YT_DATA_API_KEY: envField.string({ context: "server", access: "secret" }),
        },
    },
});