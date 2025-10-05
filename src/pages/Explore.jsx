import React, { useCallback, useRef, useState } from 'react'
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api'


const center = { lat: 40.7128, lng: -74.0060 }


// Dummy NDVI GeoJSON points - in a real app you would fetch raster/tiles from a service
const sampleNdviPoints = [
{ id: 1, lat: 40.7135, lng: -74.0066, ndvi: 0.75 },
{ id: 2, lat: 40.7116, lng: -74.0052, ndvi: 0.48 },
{ id: 3, lat: 40.7139, lng: -74.0038, ndvi: 0.22 },
]


export default function Explore(){
const { isLoaded } = useJsApiLoader({
googleMapsApiKey: 'YOUR_GOOGLE_MAPS_API_KEY'
})
const mapRef = useRef(null)
const [selectedDate, setSelectedDate] = useState('2024-01-15')
const [currentPoint, setCurrentPoint] = useState(sampleNdviPoints[0])


const onLoad = useCallback(map => { mapRef.current = map }, [])


const detectMyLocation = () => {
if(!navigator.geolocation) return alert('Geolocation not supported')
navigator.geolocation.getCurrentPosition(pos => {
const lat = pos.coords.latitude
const lng = pos.coords.longitude
mapRef.current?.panTo({lat, lng})
// In a real app, fetch NDVI for this location
setCurrentPoint({ id: 'me', lat, lng, ndvi: 0.65 })
}, err => alert('Unable to get location'))
}


return (
<div className="flex">
<aside className="w-80 p-6 border-r">
<h3 className="font-bold text-xl mb-4">Bloom Explorer</h3>
<div className="mb-6">
<label className="block text-sm text-gray-600 mb-2">Data Layers</label>
<div className="space-y-2">
<button className="w-full text-left p-3 rounded bg-green-50">NDVI</button>
<button className="w-full text-left p-3 rounded bg-gray-50">LAI</button>
<button className="w-full text-left p-3 rounded bg-gray-50">Bloom Prediction</button>
</div>
</div>


<div className="mb-6">
<label className="block text-sm text-gray-600 mb-2">Time Period</label>
<input type="date" value={selectedDate} onChange={e=>setSelectedDate(e.target.value)} className="w-full p-2 border rounded" />
</div>
</aside>
<div className="flex-1 h-screen">
  {isLoaded && (
	<GoogleMap
	  mapContainerStyle={{ width: '100%', height: '100%' }}
	  center={center}
	  zoom={14}
	  onLoad={onLoad}
	>
	  {sampleNdviPoints.map(point => (
		<Marker
		  key={point.id}
		  position={{ lat: point.lat, lng: point.lng }}
		  label={point.ndvi.toString()}
		  onClick={() => setCurrentPoint(point)}
		/>
	  ))}
	  {currentPoint && (
		<Marker
		  position={{ lat: currentPoint.lat, lng: currentPoint.lng }}
		  label="You"
		  icon={{ url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png" }}
		/>
	  )}
	</GoogleMap>
  )}
  <button
	className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded"
	onClick={detectMyLocation}
  >
	Detect My Location
  </button>
</div>
</div>
)
}