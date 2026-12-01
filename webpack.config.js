module.exports = {
	externals: {
		debug: 'debug',
		leaflet: {
			commonjs: 'leaflet',
			commonjs2: 'leaflet',
			amd: 'leaflet',
			root: 'L'
		},
		'react-leaflet': {
			commonjs: 'react-leaflet',
			commonjs2: 'react-leaflet',
			amd: 'react-leaflet',
			root: 'ReactLeaflet'
		},
		'@react-leaflet/core': {
			commonjs: '@react-leaflet/core',
			commonjs2: '@react-leaflet/core',
			amd: '@react-leaflet/core',
			root: 'ReactLeafletCore'
		},
		react: {
			commonjs: 'react',
			commonjs2: 'react',
			amd: 'react',
			root: 'React'
		}
	},
	mode: 'production',
	output: {
		library: {
			name: 'ReactLeafletD3',
			type: 'umd'
		},
		globalObject: 'this'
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
	}
};
