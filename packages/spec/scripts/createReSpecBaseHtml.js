import {resolve} from 'path';
import {readFileSync, writeFileSync, mkdirSync} from 'fs';

const SPEC_FILE = "draft01.md";
const SPEC_VERSION = "Draft 01";
const SPEC_STATUS = "unofficial";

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
        specStatus: "${SPEC_STATUS}",
        shortName: "OMS",
        editors: [{ name: "OpenMicrofrontends Contributers", url: "https://github.com/Open-Microfrontends/Open-Microfrontends" }],
        format: "markdown"
    }
</script>
<body>

<section id="abstract">
TODO
</section>

${spec}

</body>
</html>
`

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
