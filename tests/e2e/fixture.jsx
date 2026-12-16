import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LayersControl, MapContainer, useMap } from 'react-leaflet';
// Ensure d3-selection is augmented with .transition(), which bundlers
// would otherwise drop as an unused export of the d3 ESM bundle.
import 'd3-transition';
import { HexbinLayer, PingLayer } from '../../dist/index.js';

const data = {
	type: 'FeatureCollection',
	features: [
		{ type: 'Feature', geometry: { type: 'Point', coordinates: [101, 3] } },
		{ type: 'Feature', geometry: { type: 'Point', coordinates: [101.1, 3.1] } },
		{ type: 'Feature', geometry: { type: 'Point', coordinates: [100.9, 2.9] } }
	]
};

function MapProbe({ hexbinRef, secondHexbinRef, pingRef }) {
	const map = useMap();

	useEffect(() => {
		window.fixture = {
			map,
			hexbinLayer: hexbinRef.current.leafletElement,
			secondHexbinLayer: secondHexbinRef.current.leafletElement,
			pingLayer: pingRef.current.leafletElement
		};
	}, [map, hexbinRef, secondHexbinRef, pingRef]);

	return null;
}

function Fixture() {
	const [layersMounted, setLayersMounted] = useState(true);
	const hexbinRef = useRef(null);
	const secondHexbinRef = useRef(null);
	const pingRef = useRef(null);
	const layerOptions = {
		radius: 12,
		opacity: 0.5,
		duration: 200,
		colorScaleExtent: [1, undefined],
		radiusScaleExtent: [1, undefined],
		colorRange: ['#f7fbff', '#08306b'],
		radiusRange: [5, 12]
	};
	const pingOptions = {
		duration: 5000,
		fps: 32,
		opacityRange: [1, 0],
		radiusRange: [3, 50]
	};

	return (
		<>
			<button onClick={() => pingRef.current.ping([101, 3], 'e2e-ping')}>
				Add ping
			</button>
			<button onClick={() => setLayersMounted(false)}>
				Remove layers
			</button>
			<MapContainer
				center={[3, 101]}
				zoom={8}
				minZoom={1}
				maxZoom={12}
				className="fixture-map"
			>
				{layersMounted && (
					<>
						<LayersControl position="topright">
							<LayersControl.Overlay checked name="Hexbin 1">
								<HexbinLayer {...layerOptions} data={data} ref={hexbinRef} />
							</LayersControl.Overlay>
							<LayersControl.Overlay checked={false} name="Hexbin 2">
								<HexbinLayer
									{...layerOptions}
									data={{
										type: 'FeatureCollection',
										features: [
											{ type: 'Feature', geometry: { type: 'Point', coordinates: [102, 3] } }
										]
									}}
									ref={secondHexbinRef}
								/>
							</LayersControl.Overlay>
						</LayersControl>
						<PingLayer {...pingOptions} ref={pingRef} />
					</>
				)}
				{layersMounted && (
					<MapProbe
						hexbinRef={hexbinRef}
						secondHexbinRef={secondHexbinRef}
						pingRef={pingRef}
					/>
				)}
			</MapContainer>
		</>
	);
}

createRoot(document.getElementById('root')).render(<Fixture />);
