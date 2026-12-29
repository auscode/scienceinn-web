import { useCallback, useEffect, useState } from 'react';

const PAGE_SIZE = 12;

const FEED_TABS = [
    { id: 'blogs', label: 'Blogs' },
    { id: 'articles', label: 'Articles' },
    { id: 'reports', label: 'Reports' },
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

export default function Blog() {
    const [feedType, setFeedType] = useState('blogs');
    const [searchInput, setSearchInput] = useState('');
    const [activeSearch, setActiveSearch] = useState('');
    const [posts, setPosts] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [nextUrl, setNextUrl] = useState(null);
    const [prevUrl, setPrevUrl] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const buildUrl = useCallback((type, search, page) => {
        const offset = (page - 1) * PAGE_SIZE;
        const params = new URLSearchParams({
            limit: String(PAGE_SIZE),
            offset: String(offset),
        });
        if (search.trim()) {
            params.set('search', search.trim());
        }
        return `https://api.spaceflightnewsapi.net/v4/${type}/?${params.toString()}`;
    }, []);

    const fetchPosts = useCallback(async (url, page, signal) => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: { accept: 'application/json' },
                signal,
            });
            if (!response.ok) {
                throw new Error(`HTTP error ${response.status}`);
            }
            const data = await response.json();
            setPosts(data.results ?? []);
            setTotalCount(data.count ?? 0);
            setNextUrl(data.next ?? null);
            setPrevUrl(data.previous ?? null);
            setCurrentPage(page);
        } catch (err) {
            if (err.name === 'AbortError') return;
            console.error(err);
            setError(err.message);
            setPosts([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        fetchPosts(buildUrl(feedType, activeSearch, 1), 1, controller.signal);
        return () => controller.abort();
    }, [feedType, activeSearch, buildUrl, fetchPosts]);

    const handleSearch = (e) => {
        e.preventDefault();
        setActiveSearch(searchInput.trim());
    };

    const handleTabChange = (type) => {
        setFeedType(type);
        setCurrentPage(1);
    };

    const handlePageChange = (url, page) => {
        if (!url) return;
        fetchPosts(url, page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
    const showFeatured = !loading && !error && currentPage === 1 && !activeSearch && posts.length > 0;
    const featuredPost = showFeatured ? posts[0] : null;
    const gridPosts = showFeatured ? posts.slice(1) : posts;

    return (
        <div className='bg-black text-white min-h-screen overflow-x-hidden pb-20'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Header, Tabs & Search */}
                <section className='pt-14 pb-10 text-center'>
                    <h1 className='text-4xl md:text-5xl font-bold tracking-tight'>
                        ScienceInn Blogs
                    </h1>
                    <p className='text-gray-400 mt-3 max-w-2xl mx-auto text-sm sm:text-base'>
                        Latest spaceflight blogs, breaking news articles, and mission reports curated live from the Spaceflight News API.
                    </p>

                    <div className='mt-7 inline-flex rounded-lg border border-gray-800 p-1 bg-zinc-950'>
                        {FEED_TABS.map((tab) => (
                            <button
                                key={tab.id}
                                type='button'
                                onClick={() => handleTabChange(tab.id)}
                                className={`px-5 py-1.5 rounded-md text-sm font-medium transition ${
                                    feedType === tab.id
                                        ? 'bg-white text-black'
                                        : 'text-gray-300 hover:text-white'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <form
                        onSubmit={handleSearch}
                        className='mt-5 max-w-xl mx-auto flex flex-col sm:flex-row gap-2.5'
                    >
                        <input
                            type='text'
                            placeholder={`Search ${feedType}...`}
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            className='flex-1 min-w-0 px-4 py-2.5 rounded-lg bg-zinc-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-white transition'
                        />
                        <button
                            type='submit'
                            className='px-6 py-2.5 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition shrink-0'
                        >
                            Search
                        </button>
                    </form>
                </section>

                {/* Error State */}
                {error && (
                    <div className='mb-8 rounded-xl border border-red-600/50 bg-red-900/20 text-red-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-sm'>
                        <span>Failed to load posts: {error}</span>
                        <button
                            type='button'
                            onClick={() => fetchPosts(buildUrl(feedType, activeSearch, currentPage), currentPage)}
                            className='px-4 py-1.5 rounded-md bg-white text-black font-semibold hover:bg-gray-200 transition'
                        >
                            Retry
                        </button>
                    </div>
                )}

                {/* Loading Skeletons */}
                {loading ? (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div
                                key={n}
                                className='h-96 rounded-xl border border-gray-800 bg-zinc-900/60 animate-pulse'
                            />
                        ))}
                    </div>
                ) : posts.length === 0 && !error ? (
                    <div className='text-center py-16 rounded-xl border border-gray-800 bg-zinc-950 text-gray-400'>
                        No {feedType} found{activeSearch ? ` for "${activeSearch}"` : ''}.
                    </div>
                ) : (
                    <>
                        {/* Featured Top Story */}
                        {featuredPost && (
                            <article className='mb-8 rounded-2xl border border-gray-800 hover:border-white/70 bg-zinc-950 overflow-hidden transition-all duration-300'>
                                <div className='flex flex-col lg:flex-row'>
                                    {featuredPost.image_url && (
                                        <div className='lg:w-1/2 h-64 lg:h-auto min-h-[260px] overflow-hidden bg-zinc-900'>
                                            <img
                                                src={featuredPost.image_url}
                                                alt={featuredPost.title}
                                                className='w-full h-full object-cover'
                                            />
                                        </div>
                                    )}
                                    <div className='lg:w-1/2 p-6 sm:p-8 flex flex-col justify-center gap-4 min-w-0'>
                                        <div className='flex flex-wrap items-center gap-2 text-xs'>
                                            <span className='px-2.5 py-0.5 rounded-full bg-white text-black font-semibold'>
                                                Featured
                                            </span>
                                            {featuredPost.news_site && (
                                                <span className='px-2.5 py-0.5 rounded-full border border-gray-700 text-gray-300'>
                                                    {featuredPost.news_site}
                                                </span>
                                            )}
                                            <span className='text-gray-500'>
                                                {formatDate(featuredPost.published_at || featuredPost.updated_at)}
                                            </span>
                                        </div>
                                        <h2 className='text-2xl sm:text-3xl font-bold leading-snug break-words'>
                                            {featuredPost.title}
                                        </h2>
                                        {featuredPost.summary && (
                                            <p className='text-gray-300 text-sm sm:text-base leading-relaxed line-clamp-4 break-words [overflow-wrap:anywhere]'>
                                                {featuredPost.summary}
                                            </p>
                                        )}
                                        <div className='pt-2'>
                                            <a
                                                href={featuredPost.url}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                className='inline-flex items-center gap-2 bg-white text-black font-semibold px-5 py-2.5 rounded-lg hover:bg-gray-200 transition text-sm'
                                            >
                                                Read Full Story →
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        )}

                        {/* Posts Grid */}
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                            {gridPosts.map((post) => (
                                <article
                                    key={post.id}
                                    className='group flex flex-col rounded-xl border border-gray-800 hover:border-white/70 bg-zinc-950 overflow-hidden min-w-0 transition-all duration-300'
                                >
                                    {post.image_url && (
                                        <div className='aspect-[16/10] w-full overflow-hidden bg-zinc-900'>
                                            <img
                                                src={post.image_url}
                                                alt={post.title}
                                                className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                                                loading='lazy'
                                            />
                                        </div>
                                    )}
                                    <div className='p-5 flex flex-col flex-1 gap-3 min-w-0'>
                                        <div className='flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400'>
                                            <span className='px-2 py-0.5 rounded-full border border-gray-700 text-gray-300 truncate max-w-[65%]'>
                                                {post.news_site}
                                            </span>
                                            <span className='shrink-0'>
                                                {formatDate(post.published_at || post.updated_at)}
                                            </span>
                                        </div>
                                        <h3 className='font-bold text-lg leading-snug line-clamp-2 break-words'>
                                            {post.title}
                                        </h3>
                                        {post.summary && (
                                            <p className='text-sm text-gray-400 line-clamp-3 break-words [overflow-wrap:anywhere]'>
                                                {post.summary}
                                            </p>
                                        )}
                                        <div className='mt-auto pt-3 border-t border-gray-800/80'>
                                            <a
                                                href={post.url}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                className='text-sm font-semibold text-white hover:text-gray-300 transition inline-flex items-center gap-1'
                                            >
                                                Read more →
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className='flex flex-wrap items-center justify-center gap-3 mt-12'>
                            <button
                                type='button'
                                disabled={!prevUrl}
                                onClick={() => handlePageChange(prevUrl, Math.max(1, currentPage - 1))}
                                className='px-4 py-2 rounded-lg border border-gray-700 bg-zinc-950 text-sm font-medium text-white hover:border-white disabled:opacity-40 disabled:cursor-not-allowed transition'
                            >
                                ← Previous
                            </button>
                            <span className='px-4 py-2 rounded-lg bg-zinc-900 border border-gray-800 text-sm text-gray-300'>
                                Page <span className='text-white font-semibold'>{currentPage}</span> of{' '}
                                <span className='text-white font-semibold'>{totalPages}</span>
                            </span>
                            <button
                                type='button'
                                disabled={!nextUrl}
                                onClick={() => handlePageChange(nextUrl, currentPage + 1)}
                                className='px-4 py-2 rounded-lg border border-gray-700 bg-zinc-950 text-sm font-medium text-white hover:border-white disabled:opacity-40 disabled:cursor-not-allowed transition'
                            >
                                Next →
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
