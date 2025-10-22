import { readFileSync } from 'fs';
import { resolve } from 'path';
import addFormats from 'ajv-formats';
import AJV from 'ajv/dist/2020';
import PATH_TO_JSON_SCHEMAS from '../json/path';

describe('Microfrontends Schema', () => {
  it('is valid', async () => {
    const schema = JSON.parse(
      readFileSync(resolve(PATH_TO_JSON_SCHEMAS, 'open-microfrontends.json')).toString('utf-8')
    );

    const ajv = new AJV({
      strict: false,
      loadSchema: () => Promise.reject(),
    });
    addFormats(ajv);
    const compiled = await ajv.compileAsync(schema);

    expect(compiled).toBeTruthy();
  });
});
