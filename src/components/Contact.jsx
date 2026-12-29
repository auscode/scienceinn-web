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
            message: formData.get('message')
        };

        try {
            await emailjs.send(
                import.meta.env.VITE_SERVICE_ID,
                import.meta.env.VITE_TEMPLATE_ID,
                data,
                import.meta.env.VITE_USER_ID,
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
        <div className="contact flex flex-col lg:flex-row justify-between items-center bg-black py-24 px-6 bg-contact contact-class" id="contact">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-10 lg:mb-0 text-white lg:ml-10">Contact us</h1>
            <div className="bg-black border-2 p-8 rounded shadow-lg w-full max-w-lg">
                <form className="flex flex-col text-white space-y-4" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        className="p-3 border border-gray-300 rounded bg-black focus:outline-none focus:border-white"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        className="p-3 border border-gray-300 rounded bg-black focus:outline-none focus:border-white"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Your Message"
                        className="p-3 border border-gray-300 rounded bg-black focus:outline-none focus:border-white h-32"
                        required
                    ></textarea>
                    <button
                        type="submit"
                        disabled={buttonState === 'loading'}
                        className={`p-3 rounded hover:bg-white transition duration-300 flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed ${
                            buttonState === 'success' ? 'bg-gray-500 text-green-400' :
                            buttonState === 'error' ? 'bg-gray-500 text-red-400' : 'bg-gray-500 text-black'
                        }`}
                    >
                        {buttonState === 'loading' && (
                            <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 4.243 2.719 7.848 6.5 9.291l-2.5-4z"
                                ></path>
                            </svg>
                        )}
                        {buttonState === 'default' && 'Send Message'}
                        {buttonState === 'success' && 'Sent Successfully'}
                        {buttonState === 'error' && 'Failed to Send — Try Again'}
                    </button>
                </form>
            </div>
        </div>
    );
}
