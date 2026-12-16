react-leaflet-d3 Changelog
=========================

## 3.1.0 (2026-12-16)

* Replace Babel, Jest, and Webpack with a Rollup build and Vitest unit tests.
* Build ESM and CJS bundles and modernize package metadata (`type`, `exports`, `main`/`module`, `files`, `sideEffects`).
* Breaking: remove the UMD bundles. Browser/CDN users should load the ESM bundle via an import map or an `+esm` CDN URL (see the standalone react-leaflet v5 examples) instead of the `ReactLeafletD3` global.
* Breaking: `@bluehalo/leaflet-d3` is now external in the published bundles instead of being bundled by webpack. It remains a runtime dependency; bundlers and CDN import maps resolve it (see the standalone react-leaflet v5 examples).
* Inject the component CSS at runtime in the bundles, preserving the previous webpack style-loader behavior.
* Replace the webpack-based Playwright fixture and GitHub Pages demo builds with esbuild scripts.
* Remove obsolete Babel, Webpack, and Jest configuration and the `lib` build.

## 3.0.2

* Externalize `@react-leaflet/core` from the published bundles and declare it as a peer dependency to preserve the shared Leaflet context
* Add a GitHub Pages demo with embedded Hexbin and Ping CodePen examples
* Add installation, usage, and HexbinLayer/PingLayer option documentation to the GitHub Pages demo
* Document missing `colorDomain`, `radiusDomain`, `tooltip`, and `radiusScaleFactor` options in README
* Update the standalone React-Leaflet v5 examples to load `react-leaflet-d3@3.0.2`

## 3.0.1

* Add an ESM distribution with named `HexbinLayer` and `PingLayer` exports for browser/CDN imports
* Update demos and examples to use `react-leaflet-d3@3.0.1`

## 3.0.0

* Replace deprecated `@asymmetrik/leaflet-d3` with `@bluehalo/leaflet-d3` 6.x; D3 v7 is required and D3 v5 is no longer supported
* Migrate PingLayer and HexbinLayer to the React Leaflet v4/v5 hook API
* Fix layer mounting, LayersControl toggling, and unmount cleanup
* Fix HexbinLayer data updates and safely handle empty or invalid GeoJSON data
* Support React 18/19 and Leaflet 1.9+
* Remove support for React Leaflet 1.x and 2.x
* Modernize build and test dependencies
* Remove unused dependencies and address dependency audit findings

## 2.0.0 (2019-01-12)

* Make compatible with `react-leaflet@2.x`
* Update dependencies
* Update README
* Add example
