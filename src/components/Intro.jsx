import { HashLink } from 'react-router-hash-link';

export default function Intro() {
    return (
        <section className='bg-black text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900'>
            <div className='max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-14'>
                <div className='lg:w-1/2 space-y-5'>
                    <span className='text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase'>
                        Welcome to ScienceInn
                    </span>
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight'>
                        Inspiring curiosity across the cosmos
                    </h2>
                    <p className='text-gray-300 text-base sm:text-lg leading-relaxed'>
                        We are dedicated to expanding knowledge in astronomy, astrophysics, and
                        space exploration. Our goal is to turn complex scientific ideas into clear,
                        engaging stories for enthusiasts, students, and professionals alike.
                    </p>
                    <div className='pt-2'>
                        <HashLink
                            smooth
                            to='/#about'
                            className='inline-flex items-center gap-2 text-sm font-semibold text-white border-b border-white/40 pb-1 hover:border-white transition'
                        >
                            Read Our Story →
                        </HashLink>
                    </div>
                </div>
                <div className='w-full lg:w-1/2'>
                    <div className='relative w-full aspect-video rounded-2xl overflow-hidden border border-gray-800 bg-zinc-950 shadow-2xl'>
                        <iframe
                            className='w-full h-full'
                            src='https://www.youtube.com/embed/-huuq7En8Ug?si=xyvDM7rl0AVJPe07'
                            title='YouTube video player'
                            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                            allowFullScreen
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
