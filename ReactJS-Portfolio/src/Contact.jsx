import React from 'react';

const SUPABASE_URL = 'https://ibarycpxezpklevyhdao.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImliYXJ5Y3B4ZXpwa2xldnloZGFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIzMTQ0OTYsImV4cCI6MjEwNzg5MDQ5Nn0.7SAb51BdPKXprx1EemwpE8wmg4c2r0Jfbxkghv5GiH0';
let supabaseClient;

const messages = {
    sending: "Sending...",
    success: "Thanks! Your message has been sent.",
    error: "Unable to send your message right now. Please try again."
};

export default function Contact() {
    const [status, setStatus] = React.useState('idle');

    async function submit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        setStatus('sending');
        try {
            supabaseClient ??= window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
            const { error } = await supabaseClient.from('contact_messages').insert({
                name: data.get('name').trim(),
                email: data.get('email').trim(),
                message: data.get('message').trim(),
                user_agent: navigator.userAgent,
                source_page: window.location.href,
                referrer: document.referrer || null
            });
            if (error) throw error;
            form.reset();
            setStatus('success');
        } catch (error) {
            console.error('Contact form submission failed:', error);
            setStatus('error');
        }
    }
    return (
        <section className="mx-auto" id="contact">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-[200px]">
                <div className="flex flex-col justify-center" data-aos="fade-right" data-aos-duration="2000">
                    <h1 className="text-4xl font-bold text-black mb-4"><span className="headings">Let's Talk!</span></h1>
                    <p className="text-lg text-gray-400 mb-6">
                        I'm here for a good conversation or to answer any questions you might have. Let's talk!
                    </p>
                    <form onSubmit={submit} id="contact-form" className="space-y-4" method="POST">
                        <div className="relative">
                            <input
                                className="peer h-10 w-full border-b-2 border-gray-300 text-black placeholder-transparent focus:outline-none focus:border-black bg-transparent"
                                id="name" name="name" placeholder="Your Name" required type="text" />
                            <label
                                className="absolute left-0 -top-3.5 text-black text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-400 peer-focus:text-sm"
                                htmlFor="name">
                                Your Name
                            </label>
                        </div><br />
                        <div className="relative">
                            <input
                                className="peer h-10 w-full border-b-2 border-gray-300 text-black placeholder-transparent focus:outline-none focus:border-black bg-transparent"
                                id="email" name="email" placeholder="Your Email" required type="email"
                                autoComplete="email" />
                            <label
                                className="absolute left-0 -top-3.5 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-400 peer-focus:text-sm"
                                htmlFor="email">
                                Your Email
                            </label>
                        </div><br />
                        <div className="relative">
                            <textarea
                                className="peer h-32 w-full border-b-2 border-gray-300 text-black placeholder-transparent focus:outline-none focus:border-black bg-transparent py-[10px]"
                                id="message" name="message" placeholder="Your Message" required></textarea>
                            <label
                                className="absolute left-0 -top-3.5 text-gray-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-20 peer-focus:-top-3.5 peer-focus:text-gray-400 peer-focus:text-sm"
                                htmlFor="message">
                                Your Message
                            </label>
                        </div>
                        <div>
                            <button
                                className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-black bg-white hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                                disabled={status === "sending"} type="submit">
                                Send Message
                            </button>
                        </div>
                        <p id="form-status" className={status === "error" || status === "success" ? "form-status " + status : "form-status"} role="status" aria-live="polite">{messages[status]}</p>
                    </form>
                </div>
                <div className="flex items-center justify-center" data-aos="fade-left" data-aos-duration="2000">
                    <img className="images" height="400" src="images/pngegg.png" width="400" />
                </div>
            </div>
            <div className="container mx-auto px-4 text-center py-4">
                <p className="text-gray-700">
                    © 2026 Sujal Jaiswar. All rights reserved.
                </p>
                <p>
                    Designed with AI support.
                </p>
            </div>
        </section>
    );
}
