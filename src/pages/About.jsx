import React from 'react'


export default function About(){
return (
<div className="container mx-auto px-6 py-16">
<h2 className="text-3xl font-bold mb-4">About BloomWatch</h2>
<p className="text-gray-600 mb-4">BloomWatch visualizes vegetation patterns using NASA's MODIS NDVI/LAI products and ML-based bloom predictions. Use the Explore map to view NDVI and model output across locations and time.</p>
<p className="text-gray-600">This demo app is a starting point — for production use, ensure proper hosting, API authentication, and data pipelines for satellite data ingestion.</p>
</div>
)
}