import React, { createRef, useEffect } from 'react';
import { beforeAll, describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { MapContainer, useMap } from 'react-leaflet';
import { HexbinLayer } from '../src';

beforeAll(() => {
	Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, value: 400 });
	Object.defineProperty(HTMLElement.prototype, 'clientHeight', { configurable: true, value: 400 });
});

function MapCapture({ onMap }) {
	const map = useMap();
	useEffect(() => onMap(map), [map, onMap]);
	return null;
}

describe('HexbinLayer', () => {
	it('adds a layer and submits only Point feature coordinates', () => {
		const layerRef = createRef();
		const mapRef = { current: null };
		const data = {
			type: 'FeatureCollection',
			features: [
				{ type: 'Feature', geometry: { type: 'Point', coordinates: [101, 3] } },
				null,
				{ type: 'Feature', geometry: null },
				{ type: 'Feature' },
				{ type: 'Feature', geometry: { type: 'LineString', coordinates: [[101, 3], [102, 4]] } }
			]
		};
		const wrapper = render(
			<MapContainer center={[0, 0]} zoom={2} style={{ height: 400, width: 400 }}>
				<MapCapture onMap={(map) => { mapRef.current = map; }} />
				<HexbinLayer ref={layerRef} data={data} />
			</MapContainer>
		);

		const layer = layerRef.current.leafletElement;

		expect(mapRef.current.hasLayer(layer)).toBe(true);
		expect(layer.data()).toEqual([[101, 3]]);

		wrapper.unmount();

		expect(mapRef.current.hasLayer(layer)).toBe(false);
	});

	it('adds an empty dataset without passing non-point features to Leaflet D3', () => {
		const layerRef = createRef();
		render(
			<MapContainer center={[0, 0]} zoom={2} style={{ height: 400, width: 400 }}>
				<HexbinLayer
					ref={layerRef}
					data={{ type: 'FeatureCollection', features: [{ type: 'Feature', geometry: { type: 'LineString' } }] }}
				/>
			</MapContainer>
		);

		expect(layerRef.current.leafletElement.data()).toEqual([]);
	});

	it('updates data when the GeoJSON prop changes', () => {
		const layerRef = createRef();
		const wrapper = render(
			<MapContainer center={[0, 0]} zoom={2} style={{ height: 400, width: 400 }}>
				<HexbinLayer
					ref={layerRef}
					data={{ type: 'FeatureCollection', features: [
						{ type: 'Feature', geometry: { type: 'Point', coordinates: [101, 3] } }
					] }}
				/>
			</MapContainer>
		);

		wrapper.rerender(
			<MapContainer center={[0, 0]} zoom={2} style={{ height: 400, width: 400 }}>
				<HexbinLayer
					ref={layerRef}
					data={{ type: 'FeatureCollection', features: [
						{ type: 'Feature', geometry: { type: 'Point', coordinates: [102, 4] } }
					] }}
				/>
			</MapContainer>
		);

		expect(layerRef.current.leafletElement.data()).toEqual([[102, 4]]);
	});

	it('renders hexbin cells in the DOM', () => {
		const layerRef = createRef();
		render(
			<MapContainer center={[3, 101]} zoom={8} style={{ height: 400, width: 400 }}>
				<HexbinLayer
					ref={layerRef}
					data={{ type: 'FeatureCollection', features: [
						{ type: 'Feature', geometry: { type: 'Point', coordinates: [101, 3] } }
					] }}
				/>
			</MapContainer>
		);

		expect(layerRef.current.leafletElement.data()).toEqual([[101, 3]]);
		expect(document.querySelector('.hexbin-hexagon')).not.toBeNull();
	});
});
