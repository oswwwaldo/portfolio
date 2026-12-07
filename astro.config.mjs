// @ts-check
import { defineConfig, envField } from 'astro/config';
import icon from 'astro-icon';
import sitemap from "@astrojs/sitemap"; 

const getSiteUrl = () => {
    if (process.env.WORKERS_CI_BRANCH === 'main') {
        return 'https://oswwwaldo.com';
    }
    return 'http://localhost:4321';
};

// https://astro.build/config
export default defineConfig({
    site: getSiteUrl(),
    integrations: [icon(), sitemap()],
    trailingSlash: 'ignore',    
    env: {
        schema: {
            YT_DATA_API_KEY: envField.string({ context: "server", access: "secret" }),
        },
    },
});