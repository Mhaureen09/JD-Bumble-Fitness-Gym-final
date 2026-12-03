import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': resolve(root, 'src')
        }
    },
    build: {
        rollupOptions: {
            input: {
                index: resolve(root, 'index.html'),
                about: resolve(root, 'about.html'),
                admin: resolve(root, 'admin.html'),
                contact: resolve(root, 'contact.html'),
                member: resolve(root, 'member.html'),
                package: resolve(root, 'Package.html'),
                pricing: resolve(root, 'pricing.html'),
                trainers: resolve(root, 'trainers.html')
            }
        }
    }
});
