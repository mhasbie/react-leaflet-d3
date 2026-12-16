/*! react-leaflet-d3 v3.1.0 | MIT */
'use strict';

var React = require('react');
var core = require('@react-leaflet/core');
var L = require('leaflet');
require('@bluehalo/leaflet-d3');

const css$1 = ".ping {\r\n\tfill: #f00;\r\n\tstroke: #222;\r\n\tstroke-width: 0.5px;\r\n}";
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.setAttribute('data-react-leaflet-d3', '');
  style.textContent = css$1;
  document.head.appendChild(style);
}

const LeafletPingLayer = core.createLayerComponent(
  function createPingLayer(props, context) {
    return core.createElementObject(L.pingLayer(props), context);
  }
);
const PingLayer = React.forwardRef(function PingLayer2(props, ref) {
  const leafletRef = React.useRef(null);
  React.useImperativeHandle(ref, () => ({
    ping(coordinates, customClass) {
      leafletRef.current.ping(coordinates, customClass);
    },
    get leafletElement() {
      return leafletRef.current;
    }
  }), []);
  return /* @__PURE__ */ React.createElement(LeafletPingLayer, { ...props, ref: leafletRef });
});

const css = ".hexbin-hexagon {\r\n\tstroke: #000;\r\n\tstroke-width: 1px;\r\n}\r\n.hexbin-container:hover .hexbin-hexagon {\r\n\ttransition: 200ms;\r\n\tstroke: orange;\r\n\tstroke-width: 1px;\r\n\tstroke-opacity: 1;\r\n}\r\n.hexbin-tooltip {\r\n\tpadding: 8px;\r\n\tborder-radius: 4px;\r\n\tborder: 1px solid black;\r\n\tbackground-color: white;\r\n}";
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.setAttribute('data-react-leaflet-d3', '');
  style.textContent = css;
  document.head.appendChild(style);
}

function getPointCoordinates(data) {
  if (!data || !Array.isArray(data.features)) return [];
  return data.features.filter(
    (feature) => feature && feature.geometry && typeof feature.geometry === "object" && feature.geometry.type === "Point"
  ).map((feature) => feature.geometry.coordinates);
}
const LeafletHexbinLayer = core.createLayerComponent(
  function createHexbinLayer(props, context) {
    const { data, tooltip } = props;
    const layer = L.hexbinLayer(props).hoverHandler(L.HexbinHoverHandler.tooltip(tooltip));
    const coordinates = getPointCoordinates(data);
    if (coordinates.length) layer.data(coordinates);
    else layer.data([]);
    return core.createElementObject(layer, context);
  },
  function updateHexbinLayer(layer, props) {
    layer.data(getPointCoordinates(props.data));
  }
);
const HexbinLayer = React.forwardRef(function HexbinLayer2(props, ref) {
  const leafletRef = React.useRef(null);
  React.useImperativeHandle(ref, () => ({
    get leafletElement() {
      return leafletRef.current;
    }
  }), []);
  return /* @__PURE__ */ React.createElement(LeafletHexbinLayer, { ...props, ref: leafletRef });
});

exports.HexbinLayer = HexbinLayer;
exports.PingLayer = PingLayer;
//# sourceMappingURL=index.cjs.map
