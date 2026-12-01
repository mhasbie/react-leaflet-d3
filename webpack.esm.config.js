const path = require('path');
const config = require('./webpack.config');

config.entry = './src/index.js';
config.externalsType = 'module';
config.externals = {
	debug: 'debug',
	leaflet: 'leaflet',
	'react-leaflet': 'react-leaflet',
	'@react-leaflet/core': '@react-leaflet/core',
	react: 'react'
};
config.output = {
	path: path.resolve(__dirname, 'dist'),
	filename: 'react-leaflet-d3.esm.mjs',
	library: {
		type: 'module'
	}
};
config.experiments = {
	outputModule: true
};

module.exports = config;
