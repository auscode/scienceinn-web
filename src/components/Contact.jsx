import { useEffect, useRef, useState } from 'react';
import emailjs from 'emailjs-com';

export default function Contact() {
    const [buttonState, setButtonState] = useState('default');
    const timeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setButtonState('loading');

        const form = event.target;
        const formData = new FormData(form);
        const data = {
            from_name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
        };

        try {
            await emailjs.send(
                import.meta.env.VITE_SERVICE_ID,
                import.meta.env.VITE_TEMPLATE_ID,
                data,
                import.meta.env.VITE_USER_ID
            );
            setButtonState('success');
            form.reset();
        } catch (error) {
            console.error('Failed to send message:', error);
            setButtonState('error');
        } finally {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
                setButtonState('default');
            }, 3000);
        }
    };

    return (
        <section
            id='contact'
            className='relative bg-contact contact-class bg-cover text-white py-20 md:py-28 px-4 sm:px-6 lg:px-8'
        >
            <div className='absolute inset-0 bg-black/80' />
            <div className='relative max-w-5xl mx-auto rounded-2xl border border-gray-800 bg-zinc-950/90 backdrop-blur-sm overflow-hidden'>
                <div className='grid grid-cols-1 lg:grid-cols-2'>
                    <div className='p-8 sm:p-10 flex flex-col justify-center gap-4 border-b lg:border-b-0 lg:border-r border-gray-800'>
                        <span className='text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase'>
                            Get In Touch
                        </span>
                        <h2 className='text-3xl sm:text-4xl font-bold leading-tight'>
                            Contact ScienceInn
                        </h2>
                        <p className='text-gray-400 text-sm sm:text-base leading-relaxed'>
                            Have a question about space, a collaboration idea, or feedback on our
                            content? Send us a message and we&apos;ll get back to you.
                        </p>
                        <div className='flex flex-wrap gap-3 pt-2 text-sm'>
                            <a
                                href='https://www.youtube.com/scienceinn'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='px-3.5 py-1.5 rounded-lg border border-gray-700 text-gray-300 hover:border-white hover:text-white transition'
                            >
                                YouTube
                            </a>
                            <a
                                href='https://www.instagram.com/scienceinn/'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='px-3.5 py-1.5 rounded-lg border border-gray-700 text-gray-300 hover:border-white hover:text-white transition'
                            >
                                Instagram
                            </a>
                            <a
                                href='https://podcasters.spotify.com/pod/show/scienceinn'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='px-3.5 py-1.5 rounded-lg border border-gray-700 text-gray-300 hover:border-white hover:text-white transition'
                            >
                                Podcasts
                            </a>
                        </div>
                    </div>

                    <div className='p-8 sm:p-10'>
                        <form className='flex flex-col space-y-4' onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor='contact-name' className='block text-xs font-medium text-gray-400 mb-1.5'>
                                    Your Name
                                </label>
                                <input
                                    id='contact-name'
                                    type='text'
                                    name='name'
                                    placeholder='Ada Lovelace'
                                    className='w-full px-4 py-2.5 border border-gray-700 rounded-lg bg-zinc-900 text-white placeholder-gray-500 focus:outline-none focus:border-white transition'
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor='contact-email' className='block text-xs font-medium text-gray-400 mb-1.5'>
                                    Your Email
                                </label>
                                <input
                                    id='contact-email'
                                    type='email'
                                    name='email'
                                    placeholder='you@example.com'
                                    className='w-full px-4 py-2.5 border border-gray-700 rounded-lg bg-zinc-900 text-white placeholder-gray-500 focus:outline-none focus:border-white transition'
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor='contact-message' className='block text-xs font-medium text-gray-400 mb-1.5'>
                                    Message
                                </label>
                                <textarea
                                    id='contact-message'
                                    name='message'
                                    placeholder='Tell us what you have in mind...'
                                    className='w-full px-4 py-2.5 border border-gray-700 rounded-lg bg-zinc-900 text-white placeholder-gray-500 focus:outline-none focus:border-white transition h-28 resize-none'
                                    required
                                />
                            </div>
                            <button
                                type='submit'
                                disabled={buttonState === 'loading'}
                                className={`w-full py-2.5 rounded-lg font-semibold text-sm transition flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed ${
                                    buttonState === 'success'
                                        ? 'bg-green-500 text-black'
                                        : buttonState === 'error'
                                        ? 'bg-red-500 text-white'
                                        : 'bg-white text-black hover:bg-gray-200'
                                }`}
                            >
                                {buttonState === 'loading' && (
                                    <svg className='animate-spin h-4 w-4 mr-2' viewBox='0 0 24 24'>
                                        <circle
                                            className='opacity-25'
                                            cx='12'
                                            cy='12'
                                            r='10'
                                            stroke='currentColor'
                                            strokeWidth='4'
                                        />
                                        <path
                                            className='opacity-75'
                                            fill='currentColor'
                                            d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 4.243 2.719 7.848 6.5 9.291l-2.5-4z'
                                        />
                                    </svg>
                                )}
                                {buttonState === 'loading' && 'Sending...'}
                                {buttonState === 'default' && 'Send Message'}
                                {buttonState === 'success' && 'Message Sent ✓'}
                                {buttonState === 'error' && 'Failed to Send — Try Again'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
