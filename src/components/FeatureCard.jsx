import React from 'react'


export default function FeatureCard({title, children}){
return (
<div className="p-8 rounded-lg bg-white shadow-sm">
<h3 className="font-semibold text-xl mb-3">{title}</h3>
<p className="text-sm text-gray-600">{children}</p>
</div>
)
}