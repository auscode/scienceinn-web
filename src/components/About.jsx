const STATS = [
    { value: '2019', label: 'Founded' },
    { value: '3+', label: 'Media Platforms' },
    { value: 'Live', label: 'ISS & NASA Data' },
];

export default function About() {
    return (
        <section
            id='about'
            className='relative about bg-about bg-cover text-white py-20 md:py-28 px-4 sm:px-6 lg:px-8'
        >
            <div className='absolute inset-0 bg-black/80' />
            <div className='relative max-w-7xl mx-auto'>
                <div className='text-center max-w-2xl mx-auto mb-12'>
                    <span className='text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase'>
                        Who We Are
                    </span>
                    <h2 className='text-4xl md:text-5xl font-bold mt-2'>About Us</h2>
                </div>

                {/* Key stats */}
                <div className='grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-12'>
                    {STATS.map((stat) => (
                        <div
                            key={stat.label}
                            className='rounded-xl border border-gray-800 bg-zinc-950/80 backdrop-blur-sm py-4 px-3 text-center'
                        >
                            <div className='text-2xl sm:text-3xl font-bold text-white'>{stat.value}</div>
                            <div className='text-xs sm:text-sm text-gray-400 mt-1'>{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* 3-column bento cards */}
                <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                    <div className='rounded-2xl border border-gray-800 bg-zinc-950/85 backdrop-blur-sm p-6 sm:p-8'>
                        <h3 className='text-xl font-bold mb-3'>Our Mission</h3>
                        <p className='text-gray-300 text-sm sm:text-base leading-relaxed'>
                            Inspire and educate people about the wonders of STEM, with a special
                            focus on astronomy, astrophysics, and the cosmos — making complex ideas
                            accessible and engaging for everyone.
                        </p>
                    </div>
                    <div className='rounded-2xl border border-gray-800 bg-zinc-950/85 backdrop-blur-sm p-6 sm:p-8'>
                        <h3 className='text-xl font-bold mb-3'>Our Story</h3>
                        <p className='text-gray-300 text-sm sm:text-base leading-relaxed'>
                            Founded in 2019 out of a passion for exploring the universe and sharing
                            that wonder with others, ScienceInn has grown into a vibrant community
                            of enthusiasts, educators, and lifelong learners.
                        </p>
                    </div>
                    <div className='rounded-2xl border border-gray-800 bg-zinc-950/85 backdrop-blur-sm p-6 sm:p-8'>
                        <h3 className='text-xl font-bold mb-3'>What We Offer</h3>
                        <ul className='space-y-2 text-gray-300 text-sm sm:text-base'>
                            <li>• Educational videos on YouTube</li>
                            <li>• Visual explainers on Instagram</li>
                            <li>• Informative space podcasts</li>
                            <li>• Curated mission roadmaps &amp; news</li>
                            <li>• Interactive NASA gallery &amp; ISS tracker</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
