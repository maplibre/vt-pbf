import {defineConfig} from 'rolldown';
import {dts} from 'rolldown-plugin-dts';

const external = ['pbf', '@mapbox/point-geometry'];

export default defineConfig([
    {
        input: ['index.ts'],
        output: {
            file: 'dist/index.es.js',
            format: 'es',
            sourcemap: true
        },
        onwarn: (message) => {
            console.error(message);
            throw message;
        },
        external
    },
    {
        input: {index: 'index.ts'},
        output: {
            dir: 'dist',
            format: 'es'
        },
        external,
        plugins: [dts({dtsOnly: true})]
    }
]);
