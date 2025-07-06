import {startMinimalMicrofrontend} from './_generated/microfrontendClients';

console.info('Starting Microfrontend in container #root');

const host = document.getElementById('root');

startMinimalMicrofrontend('http://localhost:7890', host, {
    // id: '1',
    // lang: 'en',
    // user,
    config: {
        welcomeMessage: 'Microfrontend Demo!',
    },
    // messageBus,
});

