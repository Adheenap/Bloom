import React from 'react'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'


export default function Home(){
return (
<div>
<Hero />
<section className="container mx-auto px-6 py-16">
<h2 className="text-3xl text-center font-bold mb-8">Powered by NASA Earth Observation</h2>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
<FeatureCard title="MODIS NDVI Data">Real-time vegetation health monitoring using NASA's Moderate Resolution Imaging Spectroradiometer data.</FeatureCard>
<FeatureCard title="AI Predictions">Machine learning algorithms analyze patterns to predict optimal blooming periods and vegetation changes.</FeatureCard>
<FeatureCard title="Interactive Maps">Explore global vegetation patterns with Maps integration and location-based bloom detection.</FeatureCard>
</div>
</section>


<section className="bg-gradient-to-r from-green-600 to-green-500 text-white py-20">
<div className="container mx-auto px-6 text-center">
<h3 className="text-4xl font-bold mb-4">Ready to Explore Nature's Patterns?</h3>
<p className="mb-8">Join researchers, farmers, and nature enthusiasts in understanding global vegetation cycles.</p>
<a href="/explore" className="bg-white text-green-700 px-8 py-3 rounded-full font-semibold shadow">Start Exploring Now →</a>
</div>
</section>
</div>
)
}