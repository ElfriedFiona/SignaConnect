// Test T12 : chaque vidéo référencée par le catalogue généré doit exister dans public/videos.
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { ENTREES } from '../src/data/catalogue.generated.js';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const manquantes = [];
let total = 0;

for (const entree of Object.values(ENTREES)) {
  for (const video of Object.values(entree.videos)) {
    total += 1;
    if (!existsSync(join(racine, 'public', 'videos', video.url))) {
      manquantes.push(`${entree.name} : ${video.url}`);
    }
  }
}

if (manquantes.length > 0) {
  console.error(`${manquantes.length} vidéo(s) introuvable(s) sur ${total} :`);
  for (const ligne of manquantes) console.error(`  - ${ligne}`);
  console.error("L'application affichera « Vidéo indisponible » pour ces signes.");
  process.exit(1);
}
console.log(`Les ${total} vidéos du catalogue sont présentes dans public/videos.`);
