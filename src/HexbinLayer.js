import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import '@asymmetrik/leaflet-d3';
import './hexbin.css';

const HexbinLayer = forwardRef(function HexbinLayer(props, ref) {
	const map = useMap();
	const layerRef = useRef(null);

	useImperativeHandle(ref, () => ({
		get leafletElement() {
			return layerRef.current;
		}
	}), []);

	useEffect(() => {
		const { data, tooltip } = props;
		const layer = L.hexbinLayer(props).hoverHandler(L.HexbinHoverHandler.tooltip(tooltip));
		const points = data.features.filter((feature) =>
			feature &&
			feature.geometry &&
			typeof feature.geometry === 'object' &&
			feature.geometry.type === 'Point'
		);
		const coordinates = points.map((feature) => feature.geometry.coordinates);

		layerRef.current = layer;
		layer.addTo(map);
		if (coordinates.length) layer.data(coordinates);

		return () => {
			layer.data(null);
			map.removeLayer(layer);
			layerRef.current = null;
		};
	}, [map]);

	return null;
});

export default HexbinLayer;
