const fs = require('fs');
const http = require('http');
const path = require('path');

const files = {
	'/': {
		path: path.join(__dirname, 'index.html'),
		contentType: 'text/html; charset=utf-8'
	},
	'/fixture.js': {
		path: path.join(__dirname, 'dist', 'fixture.js'),
		contentType: 'text/javascript; charset=utf-8'
	},
	'/demo': {
		path: path.join(__dirname, '..', '..', 'docs', 'index.html'),
		contentType: 'text/html; charset=utf-8'
	},
	'/demo.bundle.js': {
		path: path.join(__dirname, '..', '..', 'docs', 'demo.bundle.js'),
		contentType: 'text/javascript; charset=utf-8'
	},
	'/data.js': {
		path: path.join(__dirname, '..', '..', 'docs', 'data.js'),
		contentType: 'text/javascript; charset=utf-8'
	}
};

const server = http.createServer((request, response) => {
	if (request.method !== 'GET') {
		response.writeHead(405);
		response.end('Method not allowed');
		return;
	}

	const file = files[request.url];
	if (!file) {
		response.writeHead(404);
		response.end('Not found');
		return;
	}

	fs.readFile(file.path, (error, content) => {
		if (error) {
			console.error(`Unable to read E2E fixture file: ${file.path}`, error);
			response.writeHead(500);
			response.end('Unable to read E2E fixture');
			return;
		}

		response.writeHead(200, { 'Content-Type': file.contentType });
		response.end(content);
	});
});

server.listen(4173, '127.0.0.1', () => {
	console.log('E2E fixture server listening on http://127.0.0.1:4173');
});
