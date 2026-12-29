import { useState } from 'react';
import fleet from '../../assets/fleet.webp';

const NASA_FLEET_PDF =
    'https://science.nasa.gov/wp-content/uploads/2024/10/smd-master-fleet-07-29-2024.pdf';
const NASA_FLEET_PAGE =
    'https://science.nasa.gov/mission-fleet/';

const ISRO_MISSIONS = [
    {
        id: 'isro-aayulsat',
        name: 'SSLV | AayulSAT-1A & others',
        rocket: 'SSLV',
        date: 'Jan 2027 (Tentative)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'Upcoming',
        provider: 'Indian Space Research Organization',
        image: 'https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/sslv_image_20220912001724.jpeg',
        description:
            'Small Satellite Launch Vehicle mission carrying AayulSAT-1A and rideshare payloads into low Earth orbit.',
    },
    {
        id: 'isro-gaganyaan-1',
        name: 'LVM-3 | Gaganyaan-1 (Uncrewed)',
        rocket: 'Launch Vehicle Mark-3 (HLVM3)',
        date: 'Q1 2027 (Target)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'Planned',
        provider: 'Indian Space Research Organization',
        image: 'https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/gslv2520mk2520iii_image_20190604000938.jpg',
        description:
            'First uncrewed orbital test flight of India’s human spaceflight programme carrying the humanoid robot Vyommitra.',
    },
    {
        id: 'isro-eos-10',
        name: 'PSLV-XL | EOS-10 (Oceansat-3A)',
        rocket: 'PSLV XL',
        date: 'Q1 2027 (Target)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'Planned',
        provider: 'Indian Space Research Organization',
        image: 'https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/pslv_image_20190224012254.jpeg',
        description:
            'Earth observation satellite dedicated to ocean color monitoring, sea surface temperature, and wind vector studies.',
    },
    {
        id: 'isro-tds-01',
        name: 'PSLV-XL | TDS-01',
        rocket: 'PSLV XL',
        date: 'Q1 2027 (Target)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'Planned',
        provider: 'Indian Space Research Organization',
        image: 'https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/pslv_image_20190224012254.jpeg',
        description:
            'Technology Demonstration Satellite validating indigenous avionics, electric propulsion, and atomic clock payloads.',
    },
    {
        id: 'isro-issa-j1',
        name: 'PSLV-CA | ISSA-J1',
        rocket: 'PSLV-CA',
        date: 'Mid 2027 (Target)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'Planned',
        provider: 'Indian Space Research Organization',
        image: 'https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/pslv_image_20230730102956.jpeg',
        description:
            'Upcoming polar orbit mission flying on the core-alone configuration of the Polar Satellite Launch Vehicle.',
    },
    {
        id: 'isro-trishna',
        name: 'PSLV | TRISHNA',
        rocket: 'PSLV',
        date: 'Late 2027 (Target)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'Planned',
        provider: 'ISRO / CNES',
        image: 'https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/pslv_image_20190508083736.jpeg',
        description:
            'Joint Indo-French thermal infrared imaging mission to monitor land surface temperatures and global water cycles.',
    },
    {
        id: 'isro-tv-d2',
        name: 'Gaganyaan Abort Test | TV-D2',
        rocket: 'Gaganyaan Abort Test Booster',
        date: '2027 (Target)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'Planned',
        provider: 'Indian Space Research Organization',
        image: 'https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/gaganyaan_abort_image_20231021132156.jpeg',
        description:
            'Second in-flight abort test validating the Crew Escape System ahead of India’s crewed Gaganyaan mission.',
    },
    {
        id: 'isro-chandrayaan-4',
        name: 'LVM-3 | Chandrayaan-4 (Sample Return)',
        rocket: 'Launch Vehicle Mark-3 (Dual Launch)',
        date: '2027–2028 (Target)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'In Development',
        provider: 'Indian Space Research Organization',
        image: 'https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/gslv2520mk2520iii_image_20190604000938.jpg',
        description:
            'Multi-module lunar sample return mission targeting the Moon’s south polar region to bring soil and rock back to Earth.',
    },
    {
        id: 'isro-shukrayaan-1',
        name: 'LVM-3 | Shukrayaan-1 (Venus Orbiter)',
        rocket: 'Launch Vehicle Mark-3',
        date: 'Mar 2028 (Target)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'In Development',
        provider: 'Indian Space Research Organization',
        image: 'https://thespacedevs-prod.nyc3.digitaloceanspaces.com/media/images/gslv2520mk2520iii_image_20190604000938.jpg',
        description:
            'India’s dedicated orbiter mission to study Venus’s dense atmosphere, surface topology, and solar-wind interactions.',
    },
    {
        id: 'isro-lupex',
        name: 'LUPEX (Chandrayaan-5)',
        rocket: 'H3 (JAXA)',
        date: '2027–2029 (Target)',
        pad: 'Tanegashima Space Center, Japan',
        status: 'In Development',
        provider: 'ISRO / JAXA',
        image: null,
        description:
            'Joint Indian-Japanese lunar polar exploration mission combining an ISRO lander with a JAXA rover to investigate water-ice reserves.',
    },
    {
        id: 'isro-bas-01',
        name: 'Bharatiya Antariksh Station (BAS-01)',
        rocket: 'LVM-3 / Next-Gen Launch Vehicle',
        date: '2028 (Base Module Target)',
        pad: 'Satish Dhawan Space Centre, India',
        status: 'In Development',
        provider: 'Indian Space Research Organization',
        image: null,
        description:
            'First module of India’s planned five-module orbital space station designed for sustained microgravity research.',
    },
];

const GLOBAL_MISSIONS = [
    {
        id: 'global-ussf-494',
        name: 'Falcon 9 Block 5 | USSF-494',
        rocket: 'Falcon 9 Block 5',
        date: 'Dec 30, 2026',
        pad: 'Vandenberg SFB, CA, USA',
        status: 'Go',
        provider: 'SpaceX',
        image: null,
        description: 'Dedicated national security mission launching for the United States Space Force.',
    },
    {
        id: 'global-starlink-15-19',
        name: 'Falcon 9 Block 5 | Starlink Group 15-19',
        rocket: 'Falcon 9 Block 5',
        date: 'Jan 2, 2027',
        pad: 'Vandenberg SFB, CA, USA',
        status: 'Go',
        provider: 'SpaceX',
        image: null,
        description: 'Deployment flight expanding SpaceX’s low Earth orbit broadband constellation.',
    },
    {
        id: 'global-igs-optical',
        name: 'H3-30 | IGS Optical Time Diversification 1',
        rocket: 'H3-30',
        date: 'Jan 10, 2027',
        pad: 'Tanegashima Space Center, Japan',
        status: 'Go',
        provider: 'Mitsubishi Heavy Industries',
        image: null,
        description: 'Japanese optical reconnaissance satellite launch aboard the H3-30 vehicle.',
    },
    {
        id: 'global-satnet-leo',
        name: 'Long March 12 | SatNet LEO Group',
        rocket: 'Long March 12',
        date: 'Jan 16, 2027 (TBC)',
        pad: 'Wenchang Space Launch Site, China',
        status: 'TBC',
        provider: 'CASC',
        image: null,
        description: 'Low Earth orbit broadband constellation deployment from Wenchang.',
    },
    {
        id: 'global-starliner-1',
        name: 'Atlas V N22 | Starliner-1',
        rocket: 'Atlas V N22',
        date: 'Jan 19, 2027 (TBC)',
        pad: 'Cape Canaveral SFS, FL, USA',
        status: 'TBC',
        provider: 'United Launch Alliance / Boeing',
        image: null,
        description: 'Operational Boeing CST-100 Starliner mission to the International Space Station.',
    },
];

const statusBadgeClass = (status) => {
    switch ((status || '').toLowerCase()) {
        case 'go':
            return 'bg-green-600/20 text-green-300 border border-green-500/50';
        case 'upcoming':
        case 'tbc':
            return 'bg-yellow-600/20 text-yellow-300 border border-yellow-500/50';
        case 'in development':
            return 'bg-blue-600/20 text-blue-300 border border-blue-500/50';
        default:
            return 'bg-gray-600/20 text-gray-300 border border-gray-500/50';
    }
};

const Missions = () => {
    const [activeTab, setActiveTab] = useState('isro');
    const missions = activeTab === 'isro' ? ISRO_MISSIONS : GLOBAL_MISSIONS;

    return (
        <div className='bg-black text-white min-h-screen overflow-x-hidden pb-16'>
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

            {/* Mission Updates */}
            <section className='max-w-7xl mx-auto px-6 pt-12'>
                <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8'>
                    <div>
                        <h2 className='text-3xl md:text-4xl font-bold'>
                            {activeTab === 'isro' ? 'Upcoming ISRO Missions' : 'Upcoming Global Missions'}
                        </h2>
                        <p className='text-gray-400 text-sm mt-1'>
                            Curated mission roadmap and launch updates (2026–2029)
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
                                    {mission.date}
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
            </section>
        </div>
    );
};

export default Missions;
