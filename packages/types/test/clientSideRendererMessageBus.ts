import type {OpenMicrofrontendsRendererFunction} from '../lib/OpenMicrofrontendsRendererFunction';

type Config = {
    name: string;
}

type MessagesPublish = {
    ping: {
        ping: boolean,
    },
    newCustomerSelected: {
        customerId: string,
    }
}

type MessagesSubscribe = {
    newCustomerSelected: {
        customerId: string,
    }
}

const renderer: OpenMicrofrontendsRendererFunction<Config, undefined, undefined, MessagesPublish, MessagesSubscribe> = async (hostEl, context) => {
    const name = context.config.name;

    context.messageBus.publish('ping', {
        ping: true,
    });

    context.messageBus.subscribe('newCustomerSelected', (message) => {
        console.info(message.customerId);
        // @ts-expect-error
        console.info(message.customerId2);
    });

    context.messageBus.publish('newCustomerSelected', {
        // @ts-expect-error
        ping: true,
    });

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
    messageBus: {
        publish(topic: string, data: any) {},
        subscribe(topic: string, cb: (data: any) => void) {},
        unsubscribe(topic: string, cb: (data: any) => void) {},
    },
});

renderer(hostEl, {
    id: '12312',
    // @ts-expect-error
    config: {
    },
    // @ts-expect-error
    messageBus: {
        publish(topic: string, data: any) {},
    },
    hostContext: {
        hostApplicationName: 'CRM Cockpit',
        services: {
            getSharedState: async () => { return {}; },
        }
    }
});
