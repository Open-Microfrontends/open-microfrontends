import type {OpenMicrofrontendsRendererFunction} from '../lib/OpenMicrofrontendsRendererFunction';

type Config = {
    name: string;
}

type Permissions = {
    perm1: boolean;
    perm2: boolean;
}

type ApiProxyPaths = {
    api1: string;
    api2: string;
}

const renderer: OpenMicrofrontendsRendererFunction<Config, Permissions, ApiProxyPaths> = async (hostEl, context) => {
    const name = context.config.name;

    const ok: boolean = context.permissions.perm1;
    // @ts-expect-error
    const perm3 = context.permissions.perm3;

    const api1Path = context.apiProxyPaths.api1;
    // @ts-expect-error
    const api3Path = context.apiProxyPaths.api3;

    // @ts-expect-error
    context.messageBus.publish('ping2', {
        ping: true,
    });

    return {};
};

const hostEl = document.createElement('div');

renderer(hostEl, {
    id: '12312',
    config: {
        name: 'test',
    },
    permissions: {
        perm1: false,
        perm2: false,
    },
    apiProxyPaths: {
        api1: 'http://localhost:3000',
        api2: 'http://localhost:3001',
    },
    hostContext: {
        hostApplicationName: 'CRM Cockpit',
        services: {
            getSharedState: async () => { return {}; },
        }
    }
});

renderer(hostEl, {
    id: '12312',
    // @ts-expect-error
    config: {
    },
    // @ts-expect-error
    permissions: {
        perm1: false,
    },
    // @ts-expect-error
    apiProxyPaths: {
        api1: 'http://localhost:3000',
    }
});
