const path = require('path')
const HTMLWebpackPlugin = require('html-webpack-plugin')
const ReactRefreshPlugin = require('@pmmmwh/react-refresh-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')

module.exports = env => {
  const isDevelopment = env && env.NODE_ENV !== 'production'

  return {
    mode: isDevelopment ? 'development' : 'production',
    entry: './src/index.js',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'index_bundle.js',
      publicPath: '/',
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
          // use: [MiniCssExtractPlugin.loader, 'css-loader'],
          use: ['style-loader', 'css-loader'],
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
      // new HTMLWebpackPlugin({
      //   filename: '404/index.html',
      //   template: '404.html',
      //   chunks: ['404Entry'],
      // }),
      new CopyWebpackPlugin({
        patterns: [{from: 'src/staticPages', to: 'static'}],
      }),
      new HTMLWebpackPlugin({
        filename: 'index.html',
        template: 'src/staticPages/home/home.html',
        chunks: ['indexEntry'],
      }),
      new HTMLWebpackPlugin({
        filename: 'app/index.html',
        template: 'public/index.html',
        chunks: ['main'],
      }),
      // new MiniCssExtractPlugin(),
      new CopyWebpackPlugin({
        patterns: [{from: 'public/static', to: 'static'}],
      }),
      new CopyWebpackPlugin({
        patterns: [{from: 'public/icons', to: ''}],
      }),
    ].filter(Boolean),
    devServer: {
      contentBase: path.join(__dirname, 'dist'),
      hot: true,
      port: 5000,
      host: '0.0.0.0',
      public: 'https://staging.pagebuildr.co',
      historyApiFallback: {
        index: '/app/index.html',
        // disableDotRule: true,
      },
      disableHostCheck: true,
    },
  }
}
