import type { OpenMicrofrontendsServerSideRenderer } from '../lib/OpenMicrofrontendsServerSideRenderer';

type Config = {
  name: string;
};

const renderer: OpenMicrofrontendsServerSideRenderer<Config> = async (context) => {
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
