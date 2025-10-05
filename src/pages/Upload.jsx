import React from 'react'


export default function Upload(){
return (
<div className="container mx-auto px-6 py-16">
<h2 className="text-3xl font-bold mb-6">Upload NDVI Data</h2>
<p className="mb-6 text-gray-600">Upload CSV / GeoTIFF-formatted NDVI timeseries for processing. This demo shows a simple local uploader; connect to your processing API to handle real files.</p>


<div className="bg-white p-6 rounded shadow">
<label className="block mb-2">Select file</label>
<input type="file" className="mb-4" />
<button className="px-4 py-2 bg-green-600 text-white rounded">Upload & Process</button>
</div>
</div>
)
}