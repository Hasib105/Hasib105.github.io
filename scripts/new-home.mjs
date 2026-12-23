// Runs after `next build`: puts the page from /home on the front of the site.
// The other pages (/work, /blog, ...) stay as Next.js built them.
import { copyFileSync, readdirSync, rmSync } from "node:fs";

for (const file of readdirSync("home")) copyFileSync(`home/${file}`, `out/${file}`);

// Next.js keeps a data copy of the old home page. Without it, links to "/" load the new page.
for (const file of readdirSync("out")) {
  if (file === "index.txt" || (file.startsWith("__next.") && file.endsWith(".txt"))) rmSync(`out/${file}`);
}
console.log("New home page is in place.");
