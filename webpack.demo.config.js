const path = require('path');

module.exports = {
	mode: 'production',
	entry: path.resolve(__dirname, 'docs/App.jsx'),
	output: {
		path: path.resolve(__dirname, 'docs'),
		filename: 'demo.bundle.js'
	},
	module: {
		rules: [
			{
				test: /\.(js|jsx)$/,
				exclude: /node_modules/,
				use: 'babel-loader'
			},
			{
				test: /\.css$/,
				use: ['style-loader', 'css-loader']
			}
		]
	},
	resolve: {
		extensions: ['.js', '.jsx', '.mjs']
	}
};
