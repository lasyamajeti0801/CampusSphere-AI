import { createApp } from './app.mjs';

const app = createApp();
const addr = await app.listen();
console.log(`CampusSphere AI server listening on http://${addr.address}:${addr.port}`);
