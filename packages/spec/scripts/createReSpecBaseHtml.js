import { resolve } from 'path';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const SPEC_FILE = process.argv[3];
const SPEC_VERSION = process.argv[2];

const spec = readFileSync(resolve(import.meta.dirname, '..', SPEC_FILE), 'utf-8');

const html = `
<html>
<head>
<title>OpenMicrofrontends Specification ${SPEC_VERSION}</title>
<script src="https://www.w3.org/Tools/respec/respec-w3c" class="remove" defer></script>
<script>
    const respecConfig = {
        specStatus: "base",
        shortName: "OMS",
        historyURI: null,
        latestVersion: null,
        thisVersion: "https://www.open-microfrontends.org/specs/${SPEC_VERSION}.html",
        canonicalURI: "https://www.open-microfrontends.org/specs/${SPEC_VERSION}.html",
        editors: [{ 
            name: "Daniel Schwarz", url: "https://github.com/DanielMathis" 
        }, { 
            name: "David Strohmaier", url: "https://github.com/davidst2017"
        }, { 
            name: "Jürgen Kofler", url: "https://github.com/nonblocking", company: "nonblocking.at gmbh" 
        }, {
            name: "Vladimir Nisevic", url: "https://github.com/niv0" 
        }],
        format: "markdown",
    }
</script>
</head>    
<body>
<p class="copyright">
    &copy; OpenMicrofrontends Contributors.
</p>

<section id="abstract">
Then <em>OpenMicrofrontends</em> project aims to provide a formal specification for <em>Microfrontends</em> provided by a server. Think of it as <em>OpenAPI</em> for Microfrontends.
<br /><br />
This specification defines how to describe, serve, and interact with <em>Microfrontends</em> in a standardized way.
<br /><br />
The specification makes it possible to decouple <em>Microfrontend</em> development from their integration and to treat <em>Microfrontends</em> exactly like 
<em>Microservices</em> with only a different formal description.
</section>

<section id="conformance">
  <!-- boilerplate will be added here -->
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
