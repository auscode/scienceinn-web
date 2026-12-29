import podcast from '../assets/podcast.webp';
import insta from '../assets/insta.webp';
import yt from '../assets/yt.webp';

const CHANNELS = [
    {
        title: 'Instagram',
        description: 'Daily space visuals, bite-sized science explainers, and cosmic highlights.',
        image: insta,
        href: 'https://www.instagram.com/scienceinn/',
        cta: 'Visit Instagram',
    },
    {
        title: 'YouTube',
        description: 'Deep-dive video essays on astrophysics, black holes, and space missions.',
        image: yt,
        href: 'https://www.youtube.com/scienceinn',
        cta: 'Visit YouTube',
    },
    {
        title: 'Podcasts',
        description: 'Long-form conversations unpacking science, discovery, and the universe.',
        image: podcast,
        href: 'https://podcasters.spotify.com/pod/show/scienceinn',
        cta: 'Listen Now',
    },
];

export default function Featured() {
    return (
        <section className='relative bg-featuredbg featuredbg bg-cover text-white py-20 px-4 sm:px-6 lg:px-8'>
            <div className='absolute inset-0 bg-black/75' />
            <div className='relative max-w-7xl mx-auto'>
                <div className='text-center mb-12'>
                    <span className='text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase'>
                        Follow Our Channels
                    </span>
                    <h2 className='text-4xl md:text-5xl font-bold mt-2'>Featured</h2>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                    {CHANNELS.map((channel) => (
                        <article
                            key={channel.title}
                            className='group flex flex-col rounded-2xl border border-gray-800 hover:border-white/70 bg-zinc-950/95 backdrop-blur-sm overflow-hidden transition-all duration-300'
                        >
                            <div className='aspect-[4/3] w-full overflow-hidden bg-zinc-900'>
                                <img
                                    src={channel.image}
                                    alt={channel.title}
                                    className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                                />
                            </div>
                            <div className='p-6 flex flex-col flex-1 gap-3'>
                                <h3 className='text-2xl font-bold'>{channel.title}</h3>
                                <p className='text-sm text-gray-400 leading-relaxed'>
                                    {channel.description}
                                </p>
                                <div className='mt-auto pt-3'>
                                    <a
                                        href={channel.href}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        className='block w-full text-center bg-white text-black font-semibold py-2.5 rounded-lg hover:bg-gray-200 transition text-sm'
                                    >
                                        {channel.cta} →
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
