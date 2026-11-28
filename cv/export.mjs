// Pravi public/cv/Nemanja-Joksimovic-CV.pdf iz cv/cv.html preko headless Chrome-a/Edge-a.
// Pokretanje: npm run cv
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = pathToFileURL(path.join(here, "cv.html")).href;
const output = path.join(here, "..", "public", "cv", "Nemanja-Joksimovic-CV.pdf");

const browser = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find(existsSync);
if (!browser) throw new Error("Nije pronađen Chrome ni Edge.");

execFileSync(browser, [
  "--headless",
  "--disable-gpu",
  "--no-pdf-header-footer",
  "--virtual-time-budget=8000",
  `--print-to-pdf=${output}`,
  source,
]);
console.log(`CV sačuvan: ${output}`);
