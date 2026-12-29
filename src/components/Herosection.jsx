import { Link } from 'react-router-dom';
import heroImg from '../assets/hero_section.webp';

const HIGHLIGHTS = [
    {
        title: 'Live ISS Tracker',
        desc: '3D globe & real-time orbital telemetry',
        to: '/gallery',
    },
    {
        title: 'ISRO & Global Missions',
        desc: 'Curated 2026–2029 launch roadmap',
        to: '/missions',
    },
    {
        title: 'Spaceflight Blogs',
        desc: 'Latest news, articles & mission reports',
        to: '/blog',
    },
    {
        title: 'NASA Fleet Chart',
        desc: 'Official Solar System mission overview',
        to: '/missions',
    },
];

export default function Herosection() {
    return (
        <section className='bg-black text-white'>
            <div className='relative h-[480px] md:h-[600px] lg:h-[680px] w-full overflow-hidden'>
                <img
                    src={heroImg}
                    alt='ScienceInn black hole hero'
                    className='w-full h-full object-cover object-center'
                />
                {/* Readability scrim */}
                <div className='absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black' />

                <div className='absolute inset-0 flex flex-col items-center justify-center text-center px-4'>
                    <span className='mb-4 px-3.5 py-1 rounded-full border border-white/25 bg-black/40 backdrop-blur-sm text-xs tracking-[0.2em] text-gray-200 font-medium'>
                        ASTRONOMY · ASTROPHYSICS · SPACEFLIGHT
                    </span>
                    <h1 className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white drop-shadow-lg'>
                        ScienceInn
                    </h1>
                    <p className='mt-3 text-lg sm:text-xl md:text-2xl text-gray-200 font-medium max-w-2xl'>
                        Born To Learn — making the cosmos accessible, visual, and inspiring for everyone.
                    </p>
                    <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
                        <Link
                            to='/missions'
                            className='px-6 py-3 rounded-lg bg-white text-black font-semibold text-sm sm:text-base hover:bg-gray-200 transition'
                        >
                            Explore Missions
                        </Link>
                        <Link
                            to='/gallery'
                            className='px-6 py-3 rounded-lg border border-white/40 bg-black/40 backdrop-blur-sm text-white font-semibold text-sm sm:text-base hover:border-white hover:bg-white/10 transition'
                        >
                            Space Gallery
                        </Link>
                    </div>
                </div>
            </div>

            {/* Quick Highlights Strip */}
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 pb-8'>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
                    {HIGHLIGHTS.map((item) => (
                        <Link
                            key={item.title}
                            to={item.to}
                            className='group rounded-xl border border-gray-800 bg-zinc-950/95 backdrop-blur-sm p-5 hover:border-white/70 transition-all duration-300'
                        >
                            <div className='flex items-center justify-between gap-2'>
                                <h2 className='font-bold text-white text-base'>{item.title}</h2>
                                <span className='text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition'>
                                    →
                                </span>
                            </div>
                            <p className='text-sm text-gray-400 mt-1'>{item.desc}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
