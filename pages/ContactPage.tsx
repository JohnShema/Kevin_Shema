
import React from 'react';
import PageShell from '../components/PageShell';

// Icon components
const EmailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
);

const GitHubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
);

const ContactPage: React.FC = () => {
    const contactInfo = [
        {
            icon: <EmailIcon />,
            title: "Email",
            detail: "shemakevin62@gmail.com",
            link: "mailto:shemakevin62@gmail.com",
            color: "text-blue-400"
        },
        {
            icon: <PhoneIcon />,
            title: "Phone",
            detail: "+1-438-923-6066",
            link: "tel:+14389236066",
            color: "text-green-400"
        },
        {
            icon: <LinkedInIcon />,
            title: "LinkedIn",
            detail: "linkedin.com/in/kevin-shema",
            link: "https://linkedin.com/in/kevin-shema",
            color: "text-blue-500"
        },
        {
            icon: <GitHubIcon />,
            title: "GitHub",
            detail: "github.com/ShemaKevin62",
            link: "https://github.com/ShemaKevin62",
            color: "text-gray-300"
        }
    ];

    return (
        <PageShell title="">
            {/* Subtitle */}
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    How about a Coffee Chat?
                </h1>
            </div>

            {/* Main Contact Container - 60-70% viewport on desktop */}
            <div className="w-[92%] md:w-[70%] lg:w-[60%] mx-auto px-4">
                <div className="bg-[#161920] p-6 md:p-8 rounded-lg shadow-xl border border-gray-700">
                    {/* Contact Cards Grid - Two columns on desktop */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                        {contactInfo.map((contact, index) => (
                            <a
                                key={index}
                                href={contact.link}
                                target={contact.title === "Email" || contact.title === "Phone" ? "_self" : "_blank"}
                                rel={contact.title === "Email" || contact.title === "Phone" ? "" : "noopener noreferrer"}
                                className="group bg-gray-800/50 p-4 rounded-lg shadow-md border border-gray-600 hover:bg-gray-700/40 hover:shadow-lg hover:border-gray-500 transition-colors duration-300 cursor-pointer overflow-hidden"
                            >
                                <div className="flex items-start gap-3">
                                    <div className={`${contact.color} flex-shrink-0`}>{contact.icon}</div>
                                    <div className="min-w-0">
                                        <h3 className="text-base font-semibold text-white mb-1">{contact.title}</h3>
                                        <p className="text-gray-300 text-sm truncate">{contact.detail}</p>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>

                    {/* Call to Action */}
                    <div className="text-center pt-6 border-t border-gray-600">
                        <p className="text-lg md:text-xl text-gray-300 mb-6">
                            Interested in working together? Feel free to reach out!
                        </p>
                        <a
                            href="mailto:shemakevin62@gmail.com"
                            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 md:py-4 px-6 md:px-8 rounded-lg shadow-lg hover:shadow-xl transition-colors duration-300"
                        >
                            Send Message
                        </a>
                    </div>
                </div>
            </div>
        </PageShell>
    );
};

export default ContactPage;
