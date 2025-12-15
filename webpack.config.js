const HTMLWebpackPlugin = require("html-webpack-plugin");
const miniCssExtractPLugin = require("mini-css-extract-plugin");
const path = require("path");

module.exports = {
  entry: "./index.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "main.js",
    clean: true, // Clean the output directory before emit
  },
  module: {
    rules: [
      {
        test: /\.css?$/,
        use: [miniCssExtractPLugin.loader, "css-loader"],
      },
      {
        test: /\.ts?$/,
        use: "ts-loader",
      },
      {
        test: /\.jsx?$/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-react"],
          },
        },
      },
    ],
  },
  resolve: {
    extensions: [".js", ".ts", ".jsx"],
  },
  plugins: [new miniCssExtractPLugin(), new HTMLWebpackPlugin()],
  devServer: {
    static: {
      directory: path.join(__dirname, "dist"),
    },
    compress: true,
    port: 8080,
    open: true, // Automatically open browser
    hot: true, // Enable hot module replacement
  },
};
