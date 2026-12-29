import { useState, useEffect, useCallback } from 'react';
import fleet from '../../assets/fleet.webp';

const NASA_FLEET_PDF =
    'https://science.nasa.gov/wp-content/uploads/2024/10/smd-master-fleet-07-29-2024.pdf';
const NASA_FLEET_PAGE =
    'https://science.nasa.gov/mission-fleet/';

const FALLBACK_ISRO_MISSIONS = [
    {
        id: 'isro-gaganyaan-1',
        name: 'LVM-3 | Gaganyaan-1 (Uncrewed)',
        rocket: 'Launch Vehicle Mark-3 (HLVM3)',
        net: '2027-03-31T00:00:00Z',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'TBD',
        provider: 'Indian Space Research Organization',
        description:
            'First uncrewed orbital test flight of India’s human spaceflight programme carrying the humanoid robot Vyommitra.',
    },
    {
        id: 'isro-eos-10',
        name: 'PSLV-XL | EOS-10 (Oceansat-3A)',
        rocket: 'PSLV XL',
        net: '2027-03-31T00:00:00Z',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'TBD',
        provider: 'Indian Space Research Organization',
        description:
            'Earth observation satellite dedicated to ocean color monitoring, sea surface temperature, and wind vector studies.',
    },
    {
        id: 'isro-tds-01',
        name: 'PSLV-XL | TDS-01',
        rocket: 'PSLV XL',
        net: '2027-03-31T00:00:00Z',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'TBD',
        provider: 'Indian Space Research Organization',
        description:
            'Technology Demonstration Satellite validating indigenous avionics, electric propulsion, and atomic clock payloads.',
    },
    {
        id: 'isro-trishna',
        name: 'PSLV | TRISHNA',
        rocket: 'PSLV',
        net: '2027-12-31T00:00:00Z',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'TBD',
        provider: 'ISRO / CNES',
        description:
            'Joint Indo-French thermal infrared imaging mission to monitor land surface temperatures and global water cycles.',
    },
    {
        id: 'isro-shukrayaan-1',
        name: 'LVM-3 | Shukrayaan-1 (Venus Orbiter)',
        rocket: 'Launch Vehicle Mark-3',
        net: '2028-03-01T00:00:00Z',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'TBD',
        provider: 'Indian Space Research Organization',
        description:
            'India’s dedicated orbiter mission to study Venus’s dense atmosphere, surface topology, and solar-wind interactions.',
    },
    {
        id: 'isro-chandrayaan-4',
        name: 'LVM-3 | Chandrayaan-4 (Sample Return)',
        rocket: 'Launch Vehicle Mark-3 (Dual Launch)',
        net: '2028-01-01T00:00:00Z',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'TBD',
        provider: 'Indian Space Research Organization',
        description:
            'Multi-module lunar sample return mission targeting the Moon’s south polar region to bring soil and rock back to Earth.',
    },
];

const formatLaunchDate = (isoDate) => {
    if (!isoDate) return 'TBD';
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return isoDate;
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

const statusBadgeClass = (status) => {
    switch ((status || '').toLowerCase()) {
        case 'go':
            return 'bg-green-600/20 text-green-300 border border-green-500/50';
        case 'tbc':
            return 'bg-yellow-600/20 text-yellow-300 border border-yellow-500/50';
        default:
            return 'bg-gray-600/20 text-gray-300 border border-gray-500/50';
    }
};

const mapLaunch = (item) => ({
    id: item.id,
    name: item.name,
    rocket: item.rocket?.configuration?.full_name || 'TBD',
    net: item.net,
    pad: item.pad?.location?.name || 'TBD',
    status: item.status?.abbrev || 'TBD',
    provider: item.launch_service_provider?.name || 'Unknown',
    image: item.image || null,
    description: item.mission?.description || '',
});

const Missions = () => {
    const [activeTab, setActiveTab] = useState('isro');
    const [missions, setMissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [usingFallback, setUsingFallback] = useState(false);
    const [error, setError] = useState(null);

    const fetchMissions = useCallback(async (tab, signal) => {
        setLoading(true);
        setError(null);
        setUsingFallback(false);

        const endpoint =
            tab === 'isro'
                ? 'https://ll.thespacedevs.com/2.2.0/launch/upcoming/?search=ISRO&limit=12'
                : 'https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=12';

        try {
            const response = await fetch(endpoint, { signal });
            if (!response.ok) {
                throw new Error(`Launch API returned HTTP ${response.status}`);
            }
            const data = await response.json();
            const results = (data.results ?? []).map(mapLaunch);
            if (results.length === 0 && tab === 'isro') {
                setMissions(FALLBACK_ISRO_MISSIONS);
                setUsingFallback(true);
            } else {
                setMissions(results);
            }
        } catch (err) {
            if (err.name === 'AbortError') return;
            if (tab === 'isro') {
                setMissions(FALLBACK_ISRO_MISSIONS);
                setUsingFallback(true);
                setError(`Live feed unavailable (${err.message}). Showing key upcoming ISRO missions.`);
            } else {
                setMissions([]);
                setError(`Could not load global launches: ${err.message}`);
            }
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        fetchMissions(activeTab, controller.signal);
        return () => controller.abort();
    }, [activeTab, fetchMissions]);

    return (
        <div className='bg-black text-white min-h-screen pb-16'>
            <h1 className='text-4xl md:text-5xl font-bold text-center pt-16 pb-8 px-4'>Missions</h1>

            {/* NASA Science Fleet Chart */}
            <section className='max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8 px-6 py-8 md:py-12'>
                <div className='w-full lg:w-1/2 space-y-5'>
                    <h2 className='text-3xl md:text-5xl font-bold leading-tight'>
                        NASA Science Fleet Chart
                    </h2>
                    <p className='text-gray-300 text-base md:text-lg leading-relaxed'>
                        NASA Science missions circle the Earth, the Sun, the Moon, Mars, and many
                        other destinations within our Solar System, including spacecraft that look
                        out even further into our universe. The Science Fleet depicts the scope of
                        NASA&apos;s activity and how all of the missions have permeated throughout
                        the solar system.
                    </p>
                    <div className='flex flex-wrap gap-4 pt-2'>
                        <a
                            href={NASA_FLEET_PDF}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center gap-2 bg-white text-black font-semibold px-5 py-2.5 rounded-lg hover:bg-gray-200 transition'
                        >
                            View Official Fleet Chart (PDF)
                        </a>
                        <a
                            href={NASA_FLEET_PAGE}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center gap-2 border border-gray-500 text-white font-semibold px-5 py-2.5 rounded-lg hover:border-white transition'
                        >
                            Explore NASA Fleet
                        </a>
                    </div>
                </div>
                <div className='w-full lg:w-1/2'>
                    <a
                        href={NASA_FLEET_PDF}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='block overflow-hidden rounded-xl border border-gray-700 hover:border-white transition'
                    >
                        <img
                            src={fleet}
                            alt='NASA Science Fleet Chart'
                            className='w-full h-auto object-cover'
                        />
                    </a>
                </div>
            </section>

            {/* Upcoming Missions */}
            <section className='max-w-7xl mx-auto px-6 pt-12'>
                <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8'>
                    <div>
                        <h2 className='text-3xl md:text-4xl font-bold'>
                            {activeTab === 'isro' ? 'Upcoming ISRO Missions' : 'Upcoming Global Launches'}
                        </h2>
                        <p className='text-gray-400 text-sm mt-1'>
                            {usingFallback
                                ? 'Curated ISRO roadmap (2027–2028)'
                                : 'Live launch schedule via Launch Library 2 (The Space Devs)'}
                        </p>
                    </div>
                    <div className='inline-flex rounded-lg border border-gray-700 p-1 bg-zinc-900 self-start sm:self-auto'>
                        <button
                            type='button'
                            onClick={() => setActiveTab('isro')}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                                activeTab === 'isro'
                                    ? 'bg-white text-black'
                                    : 'text-gray-300 hover:text-white'
                            }`}
                        >
                            ISRO
                        </button>
                        <button
                            type='button'
                            onClick={() => setActiveTab('global')}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                                activeTab === 'global'
                                    ? 'bg-white text-black'
                                    : 'text-gray-300 hover:text-white'
                            }`}
                        >
                            Global
                        </button>
                    </div>
                </div>

                {error && (
                    <div className='mb-6 rounded-lg border border-yellow-600/50 bg-yellow-900/20 text-yellow-200 px-4 py-3 text-sm'>
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className='h-72 rounded-xl border border-gray-800 bg-zinc-900/60 animate-pulse'
                            />
                        ))}
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {missions.map((mission) => (
                            <article
                                key={mission.id}
                                className='min-w-0 flex flex-col rounded-xl border border-gray-700 bg-zinc-950 overflow-hidden hover:border-white transition-all duration-300'
                            >
                                {mission.image && (
                                    <div className='h-44 w-full overflow-hidden bg-zinc-900'>
                                        <img
                                            src={mission.image}
                                            alt={mission.name}
                                            className='w-full h-full object-cover'
                                            loading='lazy'
                                        />
                                    </div>
                                )}
                                <div className='p-5 flex flex-col flex-1 gap-2 min-w-0'>
                                    <div className='flex items-start justify-between gap-3'>
                                        <h3 className='text-lg font-bold leading-snug break-words min-w-0'>
                                            {mission.name}
                                        </h3>
                                        <span
                                            className={`shrink-0 text-xs font-semibold px-2.5 py-0.5 rounded-full ${statusBadgeClass(
                                                mission.status
                                            )}`}
                                        >
                                            {mission.status}
                                        </span>
                                    </div>
                                    <p className='text-sm text-gray-300'>
                                        <span className='font-semibold text-white'>Rocket:</span>{' '}
                                        {mission.rocket}
                                    </p>
                                    <p className='text-sm text-gray-300'>
                                        <span className='font-semibold text-white'>Provider:</span>{' '}
                                        {mission.provider}
                                    </p>
                                    <p className='text-sm text-gray-300'>
                                        <span className='font-semibold text-white'>Target Date:</span>{' '}
                                        {formatLaunchDate(mission.net)}
                                    </p>
                                    <p className='text-sm text-gray-300'>
                                        <span className='font-semibold text-white'>Launch Site:</span>{' '}
                                        {mission.pad}
                                    </p>
                                    {mission.description && (
                                        <p className='text-sm text-gray-400 mt-2 line-clamp-3'>
                                            {mission.description}
                                        </p>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Missions;
