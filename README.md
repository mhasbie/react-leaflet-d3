# react-leaflet-d3

[![version](https://img.shields.io/npm/v/react-leaflet-d3.svg?style=plastic)](http://npm.im/react-leaflet-d3)
[![react-leaflet compatibility](https://img.shields.io/npm/dependency-version/react-leaflet-d3/peer/react-leaflet.svg?style=plastic)](https://github.com/mhasbie/react-leaflet-d3)
[![issues](https://img.shields.io/github/issues/mhasbie/react-leaflet-d3.svg?style=plastic)](https://github.com/mhasbie/react-leaflet-d3/issues)
[![downloads](https://img.shields.io/npm/dt/react-leaflet-d3.svg?style=plastic)](http://npm-stat.com/charts.html?package=react-leaflet-d3&from=2018-01-01)
[![MIT License](https://img.shields.io/npm/l/react-leaflet-d3.svg?style=plastic)](http://opensource.org/licenses/MIT)

React wrappers for [@bluehalo/leaflet-d3](https://github.com/bluehalo/leaflet-d3), a collection of D3.js visualizations for Leaflet. This release requires D3 v7.

Try the [live demo](https://mhasbie.github.io/react-leaflet-d3/).

CodePen demos:

- [Hexbin](https://codepen.io/m_hasbie/pen/ramoZmo)
- [Ping](https://codepen.io/m_hasbie/pen/pvPqOPK)

Compatible with React 18 or 19 and React Leaflet 4 or 5.

## Installation

```bash
npm install react-leaflet-d3 react react-dom react-leaflet leaflet d3 d3-hexbin
```

There is no UMD/global build. For browser use without a bundler, load the ESM bundle via an import map or an `+esm` CDN URL, as in the [standalone React-Leaflet v5 examples](./example/hexbin_react-leaflet-v5.html).

Customize the visualization styles using the [Leaflet D3 CSS guidance](https://github.com/bluehalo/leaflet-d3#styling).

## Usage

```javascript
import { useRef } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { HexbinLayer, PingLayer } from 'react-leaflet-d3';

function Example({ geoJsonData }) {
	const pingRef = useRef(null);

	function addPing() {
		pingRef.current.ping([101.448205, 2.935403], 'myCustomCssClass');
	}

	return (
		<>
			<button onClick={addPing}>Ping</button>
			<MapContainer
				center={[2.935403, 101.448205]}
				zoom={10}
				style={{ height: '400px' }}
			>
				<TileLayer
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
				/>
				<HexbinLayer
					data={geoJsonData}
					colorRange={['#f7fbff', '#ff0000']}
					radiusRange={[5, 12]}
				/>
				<PingLayer ref={pingRef} radiusRange={[3, 50]} />
			</MapContainer>
		</>
	);
}
```

`geoJsonData` must be a GeoJSON FeatureCollection. HexbinLayer currently uses Point features only.

## HexbinLayer options

See the [Leaflet D3 hexbin API](https://github.com/bluehalo/leaflet-d3/blob/master/docs/API.md#hexbins-api).

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `object` | `{}` | Required GeoJSON FeatureCollection; Point features are used. |
| `radius` | `int` | `12` | Hexbin radius. |
| `opacity` | `float` | `0.6` | Layer opacity. |
| `duration` | `int` | `200` | Transition duration. |
| `colorScaleExtent` | `array` | `[1, undefined]` | Color scale extent. |
| `radiusScaleExtent` | `array` | `[1, undefined]` | Radius scale extent. |
| `colorDomain` | `array` or `null` | `null` | Optional fixed D3 color scale domain. |
| `radiusDomain` | `array` or `null` | `null` | Optional fixed D3 radius scale domain. |
| `colorRange` | `array` | `['#f7fbff', '#08306b']` | Hexbin fill color range. |
| `radiusRange` | `array` | `[4, 12]` | Hexbin size range. |
| `pointerEvents` | `string` | `all` | CSS `pointer-events` value for hexbins. |
| `tooltip` | `string` or `function` | `undefined` | Feature property name or tooltip function. |

## PingLayer options and API

See the [Leaflet D3 ping API](https://github.com/bluehalo/leaflet-d3/blob/master/docs/API.md#pings-api).

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | `int` | `800` | Ping animation duration. |
| `fps` | `int` | `32` | Target animation frame rate. |
| `opacityRange` | `array` | `[1, 0]` | Opacity range as pings age. |
| `radiusRange` | `array` | `[3, 15]` | Radius range as pings age. |
| `radiusScaleFactor` | `function` | `() => 1` | Per-ping radius scale factor. |

Call `pingRef.current.ping(coordinates, cssClassName)` to add pings. Coordinates use `[longitude, latitude]` pairs.

## Tests

Unit tests run with Vitest and React Testing Library. Run the unit tests with `npm run test:unit` and the browser tests with `npm run test:e2e`. The Playwright tests require Chromium; install it with `npx playwright install chromium`. Run both suites with `npm run test:all`.

Run `npm run build:demo` to regenerate the bundle served by GitHub Pages after changing the demo source.

## Releases

Merging a pull request into `master` runs the release workflow. Before merging a release PR, update the version in both `package.json` and `package-lock.json`. The workflow uses that version to stage the package on npm and create the GitHub Release tag (`v<version>`), and stops if the tag already exists. The GitHub Release is created when staging succeeds; the npm version is not publicly available until it is approved.

## Credits and license

Credit goes to the [Leaflet D3 contributors](https://github.com/bluehalo/leaflet-d3/graphs/contributors). This package is MIT licensed.
