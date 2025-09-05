import type {OpenMicrofrontendsRendererFunction} from '../lib/OpenMicrofrontendsRendererFunction';

type Config = {
    name: string;
}

const renderer: OpenMicrofrontendsRendererFunction<Config> = async (hostEl, context) => {
    const name = context.config.name;
    // @ts-expect-error
    const name2 = context.config.name2;

    // @ts-expect-error
    const foo = context.permissions.foo;

    // @ts-expect-error
    const bar = context.apiProxyPaths.bar;

    // @ts-expect-error
    context.messageBus.publish('ping', {});

    return {};
};

const hostEl = document.createElement('div');

renderer(hostEl, {
    id: '12312',
    config: {
        name: 'test',
    },
});
