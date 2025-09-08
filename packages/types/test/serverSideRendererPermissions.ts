import type {OpenMicrofrontendsServerSideRendererFunction} from '../lib/OpenMicrofrontendsServerSideRendererFunction';

type Config = {
    name: string;
}

type Permissions = {
    perm1: boolean;
    perm2: boolean;
}

const renderer: OpenMicrofrontendsServerSideRendererFunction<Config, Permissions> = async (context) => {
    const name = context.config.name;

    const ok: boolean = context.permissions.perm1;
    // @ts-expect-error
    const perm3 = context.permissions.perm3;

    return {
        html: '<html><body></body></html>',
    };
};

renderer({
    id: '12312',
    config: {
        name: 'test',
    },
    permissions: {
        perm1: false,
        perm2: false,
    },
    hostContext: {
        hostApplicationName: 'CRM Cockpit',
    }
});

renderer({
    id: '12312',
    // @ts-expect-error
    config: {
    },
    // @ts-expect-error
    permissions: {
        perm1: false,
    },
});
