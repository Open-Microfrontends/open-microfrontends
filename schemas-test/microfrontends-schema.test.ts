import {readFileSync} from 'fs';
import {resolve} from 'path';
import AJV from 'ajv/dist/2020';

describe('Microfrontents Schema', () => {

    it('is valid', async () => {
        const schema = JSON.parse(readFileSync(resolve(__dirname, '..', 'schemas', 'open-microfrontends.json')).toString('utf-8'));

        const ajv = new AJV({
            loadSchema: () => Promise.reject(),
        });
        const compiled = await ajv.compileAsync(schema);

        expect(compiled).toBeTruthy();
    });

});
