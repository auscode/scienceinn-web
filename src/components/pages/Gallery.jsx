import { useState, useEffect, useCallback } from 'react';
import ISSGlobe from './ISSGlobe';

const QUICK_TOPICS = [
    'Space',
    'Nebula',
    'Mars',
    'Black Hole',
    'James Webb',
    'Apollo',
    'Saturn',
];

const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

const Gallery = () => {
    const [query, setQuery] = useState('space');
    const [activeQuery, setActiveQuery] = useState('space');
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);

    const fetchImages = useCallback(async (searchQuery) => {
        const term = searchQuery.trim();
        if (!term) return;
        setLoading(true);
        setError(null);
        setActiveQuery(term);
        try {
            const response = await fetch(
                `https://images-api.nasa.gov/search?q=${encodeURIComponent(term)}&media_type=image`
            );
            if (!response.ok) {
                throw new Error(`Failed to fetch images (HTTP ${response.status})`);
            }
            const data = await response.json();
            const items = data.collection?.items ?? [];
            const imageList = items
                .filter((item) => item.links?.[0]?.href && item.data?.[0])
                .map((item) => ({
                    id: item.data[0].nasa_id || item.links[0].href,
                    url: item.links[0].href,
                    title: item.data[0].title ?? 'Untitled',
                    description: item.data[0].description ?? '',
                    location: item.data[0].location || '',
                    date: item.data[0].date_created || '',
                }));
            setImages(imageList);
        } catch (err) {
            setError(err.message);
            setImages([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchImages('space');
    }, [fetchImages]);

    useEffect(() => {
        if (!selectedImage) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setSelectedImage(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedImage]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchImages(query);
    };

    const handleTopicClick = (topic) => {
        const lower = topic.toLowerCase();
        setQuery(lower);
        fetchImages(lower);
    };

    return (
        <div className='bg-black text-white min-h-screen overflow-x-hidden pb-20'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Header & Search */}
                <section className='pt-14 pb-10 text-center'>
                    <h1 className='text-4xl md:text-5xl font-bold tracking-tight'>
                        NASA Space Gallery
                    </h1>
                    <p className='text-gray-400 mt-3 max-w-2xl mx-auto text-sm sm:text-base'>
                        Explore high-resolution imagery directly from NASA&apos;s Image and Video Library alongside live International Space Station tracking.
                    </p>

                    <form
                        onSubmit={handleSearch}
                        className='mt-7 max-w-xl mx-auto flex flex-col sm:flex-row gap-2.5'
                    >
                        <input
                            type='text'
                            placeholder='Search galaxies, rovers, nebulae...'
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className='flex-1 min-w-0 px-4 py-2.5 rounded-lg bg-zinc-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-white transition'
                        />
                        <button
                            type='submit'
                            className='px-6 py-2.5 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition shrink-0'
                        >
                            Search
                        </button>
                    </form>

                    <div className='mt-4 flex flex-wrap justify-center gap-2'>
                        {QUICK_TOPICS.map((topic) => {
                            const isActive = activeQuery.toLowerCase() === topic.toLowerCase();
                            return (
                                <button
                                    key={topic}
                                    type='button'
                                    onClick={() => handleTopicClick(topic)}
                                    className={`px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium border transition ${
                                        isActive
                                            ? 'bg-white text-black border-white'
                                            : 'bg-zinc-950 text-gray-300 border-gray-700 hover:border-white hover:text-white'
                                    }`}
                                >
                                    {topic}
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Live ISS Tracker */}
                <section className='mb-14 rounded-2xl border border-gray-800 bg-zinc-950 overflow-hidden'>
                    <div className='flex flex-col lg:flex-row items-stretch'>
                        <div className='lg:w-2/5 p-6 sm:p-8 flex flex-col justify-center gap-4 border-b lg:border-b-0 lg:border-r border-gray-800'>
                            <div className='inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold tracking-wide'>
                                <span className='h-2 w-2 rounded-full bg-green-400 animate-pulse' />
                                LIVE TELEMETRY
                            </div>
                            <h2 className='text-2xl sm:text-3xl font-bold leading-tight'>
                                Track the International Space Station
                            </h2>
                            <p className='text-gray-400 text-sm sm:text-base leading-relaxed'>
                                Real-time orbital coordinates updated every 5 seconds from the Where The ISS At API. Click <span className='text-white font-medium'>Locate ISS</span> to center the globe on the station.
                            </p>
                        </div>
                        <div className='lg:w-3/5 min-w-0'>
                            <ISSGlobe />
                        </div>
                    </div>
                </section>

                {/* Gallery Grid */}
                <section>
                    <div className='flex flex-wrap items-center justify-between gap-2 mb-6'>
                        <h2 className='text-2xl font-bold capitalize'>{activeQuery} Imagery</h2>
                        {!loading && !error && (
                            <span className='text-sm text-gray-400'>
                                {images.length} {images.length === 1 ? 'result' : 'results'}
                            </span>
                        )}
                    </div>

                    {error && (
                        <div className='mb-6 rounded-lg border border-red-600/50 bg-red-900/20 text-red-200 px-4 py-3 text-sm'>
                            Error: {error}
                        </div>
                    )}

                    {loading ? (
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                <div
                                    key={n}
                                    className='h-80 rounded-xl border border-gray-800 bg-zinc-900/60 animate-pulse'
                                />
                            ))}
                        </div>
                    ) : images.length === 0 && !error ? (
                        <div className='text-center py-16 rounded-xl border border-gray-800 bg-zinc-950 text-gray-400'>
                            No images found for &ldquo;{activeQuery}&rdquo;. Try another keyword.
                        </div>
                    ) : (
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
                            {images.map((image, index) => (
                                <article
                                    key={`${image.id}-${index}`}
                                    onClick={() => setSelectedImage(image)}
                                    className='group cursor-pointer flex flex-col border border-gray-800 hover:border-white/70 rounded-xl min-w-0 overflow-hidden bg-zinc-950 transition-all duration-300'
                                >
                                    <div className='aspect-[4/3] w-full overflow-hidden bg-zinc-900'>
                                        <img
                                            src={image.url}
                                            alt={image.title}
                                            className='object-cover w-full h-full group-hover:scale-105 transition-transform duration-300'
                                            loading='lazy'
                                        />
                                    </div>
                                    <div className='p-4 flex flex-col flex-1 gap-2 min-w-0'>
                                        <h3 className='font-bold text-base leading-snug line-clamp-2 break-words'>
                                            {image.title}
                                        </h3>
                                        {image.description && (
                                            <p className='text-sm text-gray-400 line-clamp-3 break-words [overflow-wrap:anywhere]'>
                                                {image.description}
                                            </p>
                                        )}
                                        <div className='mt-auto pt-3 flex flex-col gap-1 border-t border-gray-800/80 text-xs text-gray-500'>
                                            {image.location && (
                                                <span className='truncate text-gray-400'>
                                                    {image.location}
                                                </span>
                                            )}
                                            {image.date && <span>{formatDate(image.date)}</span>}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className='fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4'
                    onClick={() => setSelectedImage(null)}
                    role='dialog'
                    aria-modal='true'
                    aria-label={selectedImage.title}
                >
                    <div
                        className='relative max-w-4xl w-full max-h-[90vh] bg-zinc-950 border border-gray-700 rounded-2xl overflow-hidden flex flex-col'
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type='button'
                            onClick={() => setSelectedImage(null)}
                            className='absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-black/70 border border-gray-600 text-white hover:bg-white hover:text-black transition flex items-center justify-center font-bold'
                            aria-label='Close image preview'
                        >
                            ✕
                        </button>
                        <div className='bg-black flex items-center justify-center max-h-[55vh] overflow-hidden'>
                            <img
                                src={selectedImage.url}
                                alt={selectedImage.title}
                                className='max-h-[55vh] w-auto object-contain'
                            />
                        </div>
                        <div className='p-6 overflow-y-auto space-y-3'>
                            <h3 className='text-xl sm:text-2xl font-bold break-words'>
                                {selectedImage.title}
                            </h3>
                            <div className='flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400'>
                                {selectedImage.location && (
                                    <span>Location: {selectedImage.location}</span>
                                )}
                                {selectedImage.date && (
                                    <span>Captured: {formatDate(selectedImage.date)}</span>
                                )}
                            </div>
                            {selectedImage.description && (
                                <p className='text-sm text-gray-300 leading-relaxed break-words [overflow-wrap:anywhere]'>
                                    {selectedImage.description}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;
