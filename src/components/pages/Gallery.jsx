import { useState, useEffect, useCallback } from 'react';
import ISSGlobe from './ISSGlobe';

const Gallery = () => {
    const [query, setQuery] = useState('space');
    const [images, setImages] = useState([]);
    const [error, setError] = useState(null);

    const truncateDescription = (description = '', wordLimit) => {
        const words = description.split(' ');
        if (words.length > wordLimit) {
            return words.slice(0, wordLimit).join(' ') + '...';
        }
        return description;
    };

    const fetchImages = useCallback(async (searchQuery) => {
        const term = searchQuery.trim();
        if (!term) return;
        setError(null);
        try {
            const response = await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(term)}&media_type=image`);
            if (!response.ok) {
                throw new Error('Failed to fetch images');
            }
            const data = await response.json();
            const items = data.collection?.items ?? [];
            const imageList = items
                .filter(item => item.links?.[0]?.href && item.data?.[0])
                .map(item => ({
                    url: item.links[0].href,
                    title: item.data[0].title ?? 'Untitled',
                    description: item.data[0].description ?? '',
                    location: item.data[0].location,
                    date: item.data[0].date_created
                }));
            setImages(imageList);
        } catch (err) {
            setError(err.message);
        }
    }, []);

    useEffect(() => {
        fetchImages('space');
    }, [fetchImages]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchImages(query);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            hour12: true
        });
    };

    return (
        <div className='bg-black text-white min-h-screen overflow-x-hidden'>
            <div className='text-4xl font-bold text-center p-10 sm:p-20 pb-5 sm:pb-10'>Gallery</div>
            <form onSubmit={handleSearch} className='text-center mb-4 px-4'>
                <input
                    type="text"
                    placeholder="Search for images"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className='text-black p-2 rounded max-w-full'
                />
                <button
                    type="submit"
                    className='ml-2 p-2 rounded bg-blue-500 text-white'
                >
                    Search
                </button>
            </form>
            <div className='flex flex-col lg:flex-row justify-center items-center p-4'>
                <div className='font-bold text-3xl sm:text-6xl text-center lg:text-left p-4 lg:w-1/2'>
                    Location of the ISS is tracked Here
                </div>
                <div className='m-4 border-2 rounded-xl w-full lg:w-1/2 overflow-hidden'>
                    <ISSGlobe />
                </div>
            </div>
            <div className='gallery-data px-4 pb-8'>
                {error && <div className='text-red-500 text-center mb-4'>{`Error: ${error}`}</div>}
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className='flex flex-col gap-3 border-2 p-4 border-white rounded-lg min-w-0 overflow-hidden bg-zinc-950'
                        >
                            <div className='h-48 w-full overflow-hidden rounded-lg bg-black'>
                                <img src={image.url} alt={image.title} className='object-cover w-full h-full' loading='lazy' />
                            </div>
                            <div className='font-bold text-lg leading-snug break-words'>{image.title}</div>
                            <div className='font-medium text-sm text-gray-300 break-words [overflow-wrap:anywhere]'>
                                {truncateDescription(image.description, 16)}
                            </div>
                            {image.location && (
                                <div className='text-sm text-gray-400 break-words'>Location: {image.location}</div>
                            )}
                            <div className='text-xs text-gray-500 mt-auto pt-2'>{formatDate(image.date)}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gallery;
