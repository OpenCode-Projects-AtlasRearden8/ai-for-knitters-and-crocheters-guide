import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.cwd();
const DOCS_DIR = join(BASE, "docs");
const SITE_DIR = join(BASE, "site");

const DOC_FILES = [
  "reading-patterns.md",
  "yarn-substitution.md",
  "fixing-dropped-stitches.md",
  "gauge-worksheet.md",
  "abbreviation-cards.md",
];

const SITE_FILES = [
  "index.html",
  "patterns.html",
  "yarn.html",
  "fixes.html",
  "worksheets.html",
];

function main() {
  // ---- Test 1: idea.md format ----
  console.log("Test 1: idea.md format...");
  const ideaPath = join(BASE, "idea.md");
  assert(existsSync(ideaPath), "idea.md missing");
  const ideaContent = readFileSync(ideaPath, "utf8");
  assert(/^Problem: /m.test(ideaContent), "idea.md missing 'Problem:' line");
  assert(/^Who: /m.test(ideaContent), "idea.md missing 'Who:' line");
  assert(/^Today: /m.test(ideaContent), "idea.md missing 'Today:' line");
  assert(/^Alternatives: /m.test(ideaContent), "idea.md missing 'Alternatives:' line");
  assert(/^Why this wins: /m.test(ideaContent), "idea.md missing 'Why this wins:' line");
  assert(/^VERDICT: BUILD/m.test(ideaContent), "idea.md missing VERDICT: BUILD");
  assert(/^VERDICT: REJECT /.test(ideaContent) === false, "idea.md must say VERDICT: BUILD");
  assert(/^VERDICT: BUILD/m.test(ideaContent), "idea.md missing VERDICT: BUILD");

  // ---- Test 2: README.md has Usage section ----
  console.log("Test 2: README.md Usage section...");
  const readmePath = join(BASE, "README.md");
  assert(existsSync(readmePath), "README.md missing");
  const readmeContent = readFileSync(readmePath, "utf8");
  assert(/^##?\s+Usage\s*$/m.test(readmeContent), "README.md missing Usage section");
  assert(/npm test/.test(readmeContent), "README Usage should mention npm test");
  assert(/```bash/.test(readmeContent), "README Usage should have bash code blocks");

  // ---- Test 3: LICENSE has exact copyright line ----
  console.log("Test 3: LICENSE copyright line...");
  const licensePath = join(BASE, "LICENSE");
  assert(existsSync(licensePath), "LICENSE missing");
  const licenseContent = readFileSync(licensePath, "utf8");
  assert(/^Copyright \(c\) 2026 Asdale Dynamics, LLC$/m.test(licenseContent), "LICENSE missing exact copyright line");

  // ---- Test 4: all docs exist and total word count >= 3000 ----
  console.log("Test 4: docs existence and word count...");
  let totalWords = 0;
  for (const doc of DOC_FILES) {
    const docPath = join(DOCS_DIR, doc);
    assert(existsSync(docPath), `doc ${doc} missing from docs/`);
    const content = readFileSync(docPath, "utf8");
    const words = content.trim().split(/\s+/).filter(w => w.length > 0).length;
    totalWords += words;
    assert(words > 0, `doc ${doc} is empty`);
  }
  assert(totalWords >= 3000, `total doc words ${totalWords} < 3000`);
  console.log(`Total doc words: ${totalWords}`);

  // ---- Test 5: all relative links in markdown docs resolve ----
  console.log("Test 5: markdown links resolve...");
  for (const doc of DOC_FILES) {
    const docPath = join(DOCS_DIR, doc);
    const content = readFileSync(docPath, "utf8");
    const links = content.match(/\[([^\]]+)\]\(([^)]+)\)/g) || [];
    for (const link of links) {
      const urlMatch = link.match(/\[([^\]]+)\]\(([^)]+)\)/);
      const target = urlMatch[2].trim();
      if (/^https?:/.test(target) || /^mailto:/.test(target)) continue;
      // strip anchor
      const filePart = target.split("#")[0];
      if (!filePart) continue;
      const resolved = join(DOCS_DIR, filePart);
      assert(existsSync(resolved), `link in ${doc} points to missing file: ${target}`);
    }
  }

  // ---- Test 6: all site HTML files exist ----
  console.log("Test 6: site HTML files exist...");
  for (const file of SITE_FILES) {
    const filePath = join(SITE_DIR, file);
    assert(existsSync(filePath), `site file ${file} missing`);
  }

  // ---- Test 7: package.json has test script ----
  console.log("Test 7: package.json test script...");
  const pkgPath = join(BASE, "package.json");
  assert(existsSync(pkgPath), "package.json missing");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  assert(pkg.scripts && pkg.scripts.test, "package.json missing test script");
  assert(pkg.scripts.test.includes("node --test"), "test script should use node --test");

  console.log("All tests passed!");
}

main();
