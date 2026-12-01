import React, { createRef } from 'react';
import { render } from '@testing-library/react';
import { MapContainer } from 'react-leaflet';
import { HexbinLayer } from '../dist/react-leaflet-d3.min.js';

beforeAll(() => {
	Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, value: 400 });
	Object.defineProperty(HTMLElement.prototype, 'clientHeight', { configurable: true, value: 400 });
});

it('renders HexbinLayer from the UMD distribution in a React Leaflet map', () => {
	const layerRef = createRef();
	const data = {
		type: 'FeatureCollection',
		features: [
			{ type: 'Feature', geometry: { type: 'Point', coordinates: [101, 3] } }
		]
	};

	render(
		<MapContainer center={[3, 101]} zoom={8} style={{ height: 400, width: 400 }}>
			<HexbinLayer ref={layerRef} data={data} />
		</MapContainer>
	);

	expect(layerRef.current.leafletElement.data()).toEqual([[101, 3]]);
	expect(document.querySelector('.hexbin-hexagon')).not.toBeNull();
});
