import { resolve } from 'path';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const SPEC_FILE = 'spec-1-0-0.md';
const SPEC_VERSION = '1.0.0';

const spec = readFileSync(resolve(import.meta.dirname, '..', SPEC_FILE), 'utf-8');

const html = `
<html>
<title>OpenMicrofrontends Specification ${SPEC_VERSION}</title>
<script
        src="https://www.w3.org/Tools/respec/respec-w3c"
        class="remove"
        defer
></script>
<script>
    var respecConfig = {
        specStatus: "base",
        shortName: "OMS",
        historyURI: null,
        latestVersion: null,
        thisVersion: "https://www.open-microfrontends.org/spec/${SPEC_FILE}",
        canonicalURI: "https://www.open-microfrontends.org/spec/${SPEC_FILE}",
        editors: [{ 
            name: "Daniel Schwarz", url: "https://github.com/DanielMathis" 
        }, { 
            name: "David Strohmaier", url: "https://github.com/davidst2017"
        }, { 
            name: "Jürgen Kofler", url: "https://github.com/nonblocking", company: "nonblocking.at gmbh" 
        }],
        format: "markdown"
    }
</script>
<body>

<p class="copyright">
    &copy; OpenMicrofrontends Contributors.
</p>

<section id="abstract">
TODO
</section>

${spec}

</body>
</html>
`;

const distDir = resolve(import.meta.dirname, '..', 'dist');
const tmpDir = resolve(import.meta.dirname, '..', 'tmp');
try {
  mkdirSync(distDir);
} catch {
  // Ignore
}
try {
  mkdirSync(tmpDir);
} catch {
  // Ignore
}

writeFileSync(resolve(tmpDir, 'respec_base.html'), html);
