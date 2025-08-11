import { readFileSync } from 'fs';
import { resolve } from 'path';
import addFormats from 'ajv-formats';
import AJV from 'ajv/dist/2020';
import PATH_TO_JSON_SCHEMAS from '../json/path';

describe('Microfrontents Definitions', () => {
  it('validates full1.json', async () => {
    const schema = JSON.parse(
      readFileSync(resolve(PATH_TO_JSON_SCHEMAS, 'open-microfrontends.json')).toString('utf-8')
    );
    const data = JSON.parse(readFileSync(resolve(__dirname, '_schemas', 'full1.json')).toString('utf-8'));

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
    const data = JSON.parse(readFileSync(resolve(__dirname, '_schemas', 'withExternalRefs.json')).toString('utf-8'));

    const ajv = new AJV({ strict: false });
    addFormats(ajv);
    const valid = ajv.validate(schema, data);

    if (!valid) {
      console.error(ajv.errors);
    }

    expect(valid).toBeTruthy();
  });
});
