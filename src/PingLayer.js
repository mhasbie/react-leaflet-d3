import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { createElementObject, createLayerComponent } from '@react-leaflet/core';
import L from 'leaflet';
import '@asymmetrik/leaflet-d3';
import './ping.css';

const LeafletPingLayer = createLayerComponent(
	function createPingLayer(props, context) {
		return createElementObject(L.pingLayer(props), context);
	}
);

const PingLayer = forwardRef(function PingLayer(props, ref) {
	const leafletRef = useRef(null);

	useImperativeHandle(ref, () => ({
		ping(coordinates, customClass) {
			leafletRef.current.ping(coordinates, customClass);
		},
		get leafletElement() {
			return leafletRef.current;
		}
	}), []);

	return <LeafletPingLayer {...props} ref={leafletRef} />;
});

export default PingLayer;
