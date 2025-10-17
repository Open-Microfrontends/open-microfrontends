import { readFileSync } from 'fs';
import { resolve } from 'path';
import { parse as parseYaml } from 'yaml';
import addFormats from 'ajv-formats';
import AJV from 'ajv/dist/2020';
import PATH_TO_JSON_SCHEMAS from '../json/path';

describe('Microfrontents Definitions', () => {
  it('validates descriptionFull.json', async () => {
    const schema = JSON.parse(
      readFileSync(resolve(PATH_TO_JSON_SCHEMAS, 'open-microfrontends.json')).toString('utf-8')
    );
    const data = parseYaml(
      readFileSync(resolve(__dirname, '..', 'examples', 'descriptionFull.yaml')).toString('utf-8')
    );

    const ajv = new AJV({ strict: false });
    addFormats(ajv);
    const valid = ajv.validate(schema, data);

    if (!valid) {
      console.error(ajv.errors);
    }

    expect(valid).toBeTruthy();
  });

  it('validates withExternalRefs.json', async () => {
    const schema = JSON.parse(
      readFileSync(resolve(PATH_TO_JSON_SCHEMAS, 'open-microfrontends.json')).toString('utf-8')
    );
    const data = parseYaml(
      readFileSync(resolve(__dirname, '..', 'examples', 'descriptionWithExternalRefs.yaml')).toString('utf-8')
    );

    const ajv = new AJV({ strict: false });
    addFormats(ajv);
    const valid = ajv.validate(schema, data);

    if (!valid) {
      console.error(ajv.errors);
    }

    expect(valid).toBeTruthy();
  });
});
