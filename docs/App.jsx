import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';

const randomCoordinates = [
	[101.448205, 2.935403],
	[139.16909728, 27.42601622],
	[171.39610621, 35.19390889],
	[73.8571851, 36.91240205],
	[27.92490639, 35.33129399],
	[21.59706067, -24.43763408],
	[33.69895129, 28.65576877],
	[98.02207926, -26.04906535],
	[83.99359384, -11.10758864],
	[60.95785004, 9.92946478],
	[92.34819791, 31.25754795]
];

function PingRequest({ request, pingRef }) {
	const map = useMap();

	useEffect(() => {
		if (!request) return;

		map.setView(
			[request.latitude, request.longitude],
			Math.min(map.getZoom(), 6)
		);
		pingRef.current.ping([request.longitude, request.latitude]);
	}, [map, request, pingRef]);

	return null;
}

function App() {
	const [HexbinLayer, setHexbinLayer] = useState(null);
	const [PingLayer, setPingLayer] = useState(null);
	const [loadError, setLoadError] = useState('');
	const [latitude, setLatitude] = useState('2.935403');
	const [longitude, setLongitude] = useState('101.448205');
	const [pingError, setPingError] = useState('');
	const [pingRequest, setPingRequest] = useState(null);
	const pingRef = useRef(null);

	useEffect(() => {
		import('react-leaflet-d3')
			.then((module) => {
				if (!module.HexbinLayer || !module.PingLayer) {
					throw new Error('The package must export both HexbinLayer and PingLayer.');
				}

				setHexbinLayer(() => module.HexbinLayer);
				setPingLayer(() => module.PingLayer);
			})
			.catch((error) => {
				console.error('Failed to load react-leaflet-d3.', error);
				setLoadError(error.message || String(error));
			});
	}, []);

	const options = {
		radius: 12,
		opacity: 0.5,
		duration: 200,
		colorScaleExtent: [1, undefined],
		radiusScaleExtent: [1, undefined],
		colorDomain: null,
		radiusDomain: null,
		colorRange: ['#f7fbff', '#08306b'],
		radiusRange: [5, 12],
		pointerEvents: 'all'
	};

	const pingOptions = {
		colorScaleExtent: [1, undefined],
		radiusScaleExtent: [1, undefined],
		colorRange: ['#f7fbff', '#ff0000'],
		radiusRange: [3, 50]
	};

	function chooseRandomCoordinate() {
		const [randomLongitude, randomLatitude] =
			randomCoordinates[Math.floor(Math.random() * randomCoordinates.length)];
		setLatitude(String(randomLatitude));
		setLongitude(String(randomLongitude));
		setPingError('');
	}

	function ping(event) {
		event.preventDefault();

		const parsedLatitude = Number(latitude);
		const parsedLongitude = Number(longitude);
		if (
			latitude.trim() === '' ||
			longitude.trim() === '' ||
			!Number.isFinite(parsedLatitude) ||
			parsedLatitude < -90 ||
			parsedLatitude > 90 ||
			!Number.isFinite(parsedLongitude) ||
			parsedLongitude < -180 ||
			parsedLongitude > 180
		) {
			setPingError('Enter a latitude from -90 to 90 and a longitude from -180 to 180.');
			return;
		}

		setPingError('');
		setPingRequest({
			latitude: parsedLatitude,
			longitude: parsedLongitude
		});
	}

	return (
		<div>
			<form className="ping-controls" onSubmit={ping}>
				<div className="coordinate-fields">
					<div className="coordinate-field">
						<label htmlFor="latitude">Latitude</label>
						<input
							id="latitude"
							type="number"
							min="-90"
							max="90"
							step="any"
							required
							value={latitude}
							onChange={(event) => setLatitude(event.target.value)}
						/>
					</div>
					<div className="coordinate-field">
						<label htmlFor="longitude">Longitude</label>
						<input
							id="longitude"
							type="number"
							min="-180"
							max="180"
							step="any"
							required
							value={longitude}
							onChange={(event) => setLongitude(event.target.value)}
						/>
					</div>
				</div>
				<div className="ping-actions">
					<button type="button" className="button-secondary" onClick={chooseRandomCoordinate}>
						Random coordinate
					</button>
					<button type="submit" disabled={!PingLayer || Boolean(loadError)}>
						Ping
					</button>
				</div>
				{pingError && <p className="ping-error" role="alert">{pingError}</p>}
			</form>
			<div className="map-frame">
				{loadError ? (
					<div className="load-error" role="alert">
						Unable to load the demo layers. Check that the package version in the import map is published and available. {loadError}
					</div>
				) : HexbinLayer && PingLayer ? (
					<MapContainer
						center={[2.935403, 101.448205]}
						zoom={10}
						minZoom={1}
						maxZoom={22}
					>
						<TileLayer
							attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
							url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
						/>
						<HexbinLayer {...options} data={window.data} />
						<PingLayer {...pingOptions} ref={pingRef} />
						<PingRequest request={pingRequest} pingRef={pingRef} />
					</MapContainer>
				) : (
					<p role="status">Loading map...</p>
				)}
			</div>
		</div>
	);
}

createRoot(document.getElementById('container')).render(<App />);
