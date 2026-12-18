// Copies the v2 token file to public/downloads so the docs can offer it as a download.
// The copy is generated on every dev start and build, so it never goes out of date.
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('public/downloads', { recursive: true });
copyFileSync('app/styles/namirial-theme.css', 'public/downloads/namirial-theme.css');
