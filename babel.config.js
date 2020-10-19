const isDev = String(process.env.NODE_ENV) === 'development'
const isTest = String(process.env.NODE_ENV) === 'test'

module.exports = {
  presets: [
    ['@babel/preset-env', {modules: isTest ? 'commonjs' : false}],
    ['@babel/preset-react'],
  ],
  plugins: [
    '@babel/plugin-transform-async-to-generator',
    '@babel/plugin-transform-regenerator',
    // ['@babel/plugin-proposal-class-properties'],
    // [
    //   '@babel/plugin-transform-runtime',
    //   {
    //     regenerator: true,
    //   },
    // ],
    // Applies the react-refresh Babel plugin on non-production modes only
    isDev && 'react-refresh/babel',
  ].filter(Boolean),
}
