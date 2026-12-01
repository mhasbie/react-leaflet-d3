import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { createElementObject, createLayerComponent } from '@react-leaflet/core';
import L from 'leaflet';
import '@asymmetrik/leaflet-d3';
import './hexbin.css';

function getPointCoordinates(data) {
	if (!data || !Array.isArray(data.features)) return [];

	return data.features
		.filter((feature) =>
			feature &&
			feature.geometry &&
			typeof feature.geometry === 'object' &&
			feature.geometry.type === 'Point'
		)
		.map((feature) => feature.geometry.coordinates);
}

const LeafletHexbinLayer = createLayerComponent(
	function createHexbinLayer(props, context) {
		const { data, tooltip } = props;
		const layer = L.hexbinLayer(props).hoverHandler(L.HexbinHoverHandler.tooltip(tooltip));
		const coordinates = getPointCoordinates(data);

		if (coordinates.length) layer.data(coordinates);
		else layer.data([]);

		return createElementObject(layer, context);
	},
	function updateHexbinLayer(layer, props) {
		layer.data(getPointCoordinates(props.data));
	}
);

const HexbinLayer = forwardRef(function HexbinLayer(props, ref) {
	const leafletRef = useRef(null);

	useImperativeHandle(ref, () => ({
		get leafletElement() {
			return leafletRef.current;
		}
	}), []);

	return <LeafletHexbinLayer {...props} ref={leafletRef} />;
});

export default HexbinLayer;
