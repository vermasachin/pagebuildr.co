const path = require('path')
const HTMLWebpackPlugin = require('html-webpack-plugin')
const ReactRefreshPlugin = require('@pmmmwh/react-refresh-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')

module.exports = env => {
  const isDevelopment = env && env.NODE_ENV !== 'production'

  return {
    mode: isDevelopment ? 'development' : 'production',
    entry: './src/index.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'index_bundle.js',
      // publicPath: '/',
    },
    resolve: {
      alias: {
        api: path.resolve(__dirname, 'src/shared/api/'),
        context: path.resolve(__dirname, 'src/shared/context/'),
        shared: path.resolve(__dirname, 'src/components/shared/'),
      },
    },
    module: {
      rules: [
        {
          test: /\.(js)$/,
          exclude: /node_modules/,
          use: 'babel-loader',
        },
        {
          test: /\.css$/i,
          use: [MiniCssExtractPlugin.loader, 'css-loader'],
        },
        {
          test: /\.(png|jpe?g|gif|svg)$/i,
          use: [
            {
              loader: 'file-loader',
            },
          ],
        },
      ],
    },
    plugins: [
      isDevelopment && new ReactRefreshPlugin(),
      new HTMLWebpackPlugin({
        template: 'public/index.html',
      }),
      new MiniCssExtractPlugin(),
      new CopyWebpackPlugin({
        patterns: [{from: 'public/static', to: 'static'}],
      }),
    ].filter(Boolean),
    devServer: {
      hot: true,
      port: 5000,
      host: '0.0.0.0',
      public: '192.168.1.3:5000',
      historyApiFallback: {
        disableDotRule: true,
      },
      disableHostCheck: true,
    },
  }
}
