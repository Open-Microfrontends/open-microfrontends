import {readFileSync} from 'fs';
import {resolve} from 'path';
import AJV from 'ajv/dist/2020';

describe('Microfrontents Definitions', () => {

    it('validates full1.json', async () => {
        const schema = JSON.parse(readFileSync(resolve(__dirname, '..', 'schemas', 'open-microfrontends.json')).toString('utf-8'));
        const data = JSON.parse(readFileSync(resolve(__dirname, '_schemas', 'full1.json')).toString('utf-8'));

        const ajv = new AJV();
        const valid = ajv.validate(schema, data);

        if (!valid) {
            console.error(ajv.errors);
        }

        expect(valid).toBeTruthy();
    });

    it('validates withExternalRefs.json', async () => {
        const schema = JSON.parse(readFileSync(resolve(__dirname, '..', 'schemas', 'open-microfrontends.json')).toString('utf-8'));
        const data = JSON.parse(readFileSync(resolve(__dirname, '_schemas', 'withExternalRefs.json')).toString('utf-8'));

        const ajv = new AJV();
        const valid = ajv.validate(schema, data);

        if (!valid) {
            console.error(ajv.errors);
        }

        expect(valid).toBeTruthy();
    });
});
