import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

const environment  = process.env.TEST_ENV||'qa';
dotenv.config({
    path:`.env.${environment}`
});

export default defineConfig({

    testDir: './tests',

    timeout: 30000,

    expect: {
        timeout: 5000
    },

    fullyParallel: true,

    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    use: {
        baseURL: process.env.BASE_URL,
        extraHTTPHeaders: {
            'Content-Type': 'application/json'
        }
    }
});