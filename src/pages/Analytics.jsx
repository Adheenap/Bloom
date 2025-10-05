import React from 'react'


export default function Analytics(){
return (
<div className="container mx-auto px-6 py-16">
<h2 className="text-3xl font-bold mb-6">Analytics</h2>
<p className="text-gray-600 mb-8">Interactive charts and model outputs would appear here. Connect to your model inference endpoints and metrics store to populate charts.</p>


<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="p-6 bg-white rounded shadow">Placeholder chart 1</div>
<div className="p-6 bg-white rounded shadow">Placeholder chart 2</div>
</div>
</div>
)
}