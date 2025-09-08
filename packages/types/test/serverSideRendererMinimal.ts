import type {OpenMicrofrontendsServerSideRendererFunction} from '../lib/OpenMicrofrontendsServerSideRendererFunction';

type Config = {
    name: string;
}

const renderer: OpenMicrofrontendsServerSideRendererFunction<Config> = async (context) => {
    const name = context.config.name;
    // @ts-expect-error
    const name2 = context.config.name2;

    // @ts-expect-error
    const foo = context.permissions.foo;

    return {
        html: '<html><body></body></html>',
    };
};

renderer({
    id: '12312',
    config: {
        name: 'test',
    },
});
