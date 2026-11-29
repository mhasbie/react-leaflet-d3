import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import '@asymmetrik/leaflet-d3';
import './ping.css';

const PingLayer = forwardRef(function PingLayer(props, ref) {
	const map = useMap();
	const layerRef = useRef(null);

	useImperativeHandle(ref, () => ({
		ping(coordinates, customClass) {
			layerRef.current.ping(coordinates, customClass);
		},
		get leafletElement() {
			return layerRef.current;
		}
	}), []);

	useEffect(() => {
		const layer = L.pingLayer(props);
		layerRef.current = layer;
		layer.addTo(map);

		return () => {
			map.removeLayer(layer);
			layerRef.current = null;
		};
	}, [map]);

	return null;
});

export default PingLayer;
