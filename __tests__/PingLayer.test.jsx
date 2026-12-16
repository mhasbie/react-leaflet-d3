import React, { createRef, useEffect } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { MapContainer, useMap } from 'react-leaflet';
import { PingLayer } from '../src';

function MapCapture({ onMap }) {
	const map = useMap();
	useEffect(() => onMap(map), [map, onMap]);
	return null;
}

function renderOnMap(children, onMap) {
	return render(
		<MapContainer center={[0, 0]} zoom={2} style={{ height: 400, width: 400 }}>
			<MapCapture onMap={onMap} />
			{children}
		</MapContainer>
	);
}

describe('PingLayer', () => {
	it('adds the Leaflet layer to the map and removes it on unmount', () => {
		const pingRef = createRef();
		const mapRef = { current: null };
		const wrapper = renderOnMap(
			<PingLayer ref={pingRef} />,
			(map) => { mapRef.current = map; }
		);
		const layer = pingRef.current.leafletElement;

		expect(mapRef.current.hasLayer(layer)).toBe(true);

		wrapper.unmount();

		expect(mapRef.current.hasLayer(layer)).toBe(false);
	});

	it('forwards ping() calls and custom classes to the Leaflet layer', () => {
		const pingRef = createRef();
		renderOnMap(<PingLayer ref={pingRef} />, () => {});
		const spyPing = vi.spyOn(pingRef.current.leafletElement, 'ping');

		act(() => {
			pingRef.current.ping([0, 0], 'custom-ping');
		});

		expect(spyPing).toHaveBeenCalledWith([0, 0], 'custom-ping');
	});
});
