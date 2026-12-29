import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import logo from '../assets/S.png';

const NAV_ITEMS = [
    { label: 'Home', to: '/', type: 'link' },
    { label: 'About', to: '/#about', type: 'hash' },
    { label: 'Blog', to: '/blog', type: 'link' },
    { label: 'Gallery', to: '/gallery', type: 'link' },
    { label: 'Missions', to: '/missions', type: 'link' },
    { label: 'Contact', to: '/#contact', type: 'hash' },
];

export default function Topmenu() {
    const [isNavOpen, setIsNavOpen] = useState(false);
    const { pathname, hash } = useLocation();

    const toggleMenu = () => setIsNavOpen((open) => !open);
    const closeMenu = () => setIsNavOpen(false);

    const isActive = (item) => {
        if (item.type === 'hash') {
            const targetHash = item.to.slice(1);
            return pathname === '/' && hash === targetHash;
        }
        if (item.to === '/') {
            return pathname === '/' && hash !== '#about' && hash !== '#contact';
        }
        return pathname === item.to;
    };

    const linkClass = (item) =>
        `text-sm md:text-base font-medium transition ${
            isActive(item) ? 'text-white' : 'text-gray-400 hover:text-white'
        }`;

    return (
        <header className='sticky top-0 z-40 bg-black border-b border-gray-800/80 w-full'>
            <div className='max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3'>
                <Link to='/' onClick={closeMenu} className='flex items-center gap-3'>
                    <div className='h-10 w-10'>
                        <img src={logo} alt='ScienceInn logo' className='h-full w-full object-contain' />
                    </div>
                    <span className='text-white font-bold text-lg tracking-tight hidden sm:inline'>
                        ScienceInn
                    </span>
                </Link>

                <nav className='hidden lg:flex items-center gap-7'>
                    {NAV_ITEMS.map((item) =>
                        item.type === 'hash' ? (
                            <HashLink key={item.label} smooth to={item.to} className={linkClass(item)}>
                                {item.label}
                            </HashLink>
                        ) : (
                            <Link key={item.label} to={item.to} className={linkClass(item)}>
                                {item.label}
                            </Link>
                        )
                    )}
                </nav>

                <button
                    type='button'
                    onClick={toggleMenu}
                    className='lg:hidden p-2 rounded-lg border border-gray-800 text-white hover:border-gray-600 transition'
                    aria-label={isNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
                >
                    <img
                        width='22'
                        height='22'
                        src={
                            isNavOpen
                                ? 'https://img.icons8.com/ios-filled/50/FFFFFF/delete-sign.png'
                                : 'https://img.icons8.com/ios-filled/50/FFFFFF/menu.png'
                        }
                        alt={isNavOpen ? 'Close' : 'Menu'}
                    />
                </button>
            </div>

            {isNavOpen && (
                <nav className='lg:hidden border-t border-gray-800 bg-black px-6 py-5 flex flex-col gap-4'>
                    {NAV_ITEMS.map((item) =>
                        item.type === 'hash' ? (
                            <HashLink
                                key={item.label}
                                smooth
                                to={item.to}
                                onClick={closeMenu}
                                className={linkClass(item)}
                            >
                                {item.label}
                            </HashLink>
                        ) : (
                            <Link
                                key={item.label}
                                to={item.to}
                                onClick={closeMenu}
                                className={linkClass(item)}
                            >
                                {item.label}
                            </Link>
                        )
                    )}
                </nav>
            )}
        </header>
    );
}
