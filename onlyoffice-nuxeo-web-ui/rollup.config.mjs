import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import alias from '@rollup/plugin-alias';
import path from 'path';

export default {
  input: path.resolve('src/main/resources/web/nuxeo.war/ui/onlyoffice/index.js'),
  output: {
    file: 'target/classes/web/nuxeo.war/ui/onlyoffice/onlyoffice.bundle.js',
    format: 'esm',
    sourcemap: true,
  },
  plugins: [
    resolve({ browser: true }),
    commonjs(),
    alias({
      entries: [
        { find: /^@nuxeo\/nuxeo-ui-elements\/(.*)$/, replacement: '/nuxeo/ui/nuxeo-ui-elements/$1' },
        { find: /^@nuxeo\/nuxeo-elements\/(.*)$/,    replacement: '/nuxeo/ui/nuxeo-elements/$1' },
        { find: /^@polymer\/(.*)$/,                  replacement: '/nuxeo/ui/@polymer/$1' },
      ],
    }),
  ],
  external: [
    /^\/nuxeo\/ui\//,
  ],
};
