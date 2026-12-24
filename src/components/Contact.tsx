// components/Contact.tsx
import React from 'react';

const contactLinks = [
    {
        label: 'Email',
        value: 'wambuimwangibrian@gmail.com',
        href: 'mailto:wambuimwangibrian@gmail.com',
        external: false,
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        label: 'LinkedIn',
        value: 'mwangi-brian-wambui',
        href: 'https://www.linkedin.com/in/mwangi-brian-wambui/',
        external: true,
        icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
        ),
    },
    {
        label: 'GitHub',
        value: 'bmwangi-dev',
        href: 'https://github.com/bmwangi-dev',
        external: true,
        icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
        ),
    },
    {
        label: 'GitLab',
        value: 'wambuimwangibrian',
        href: 'https://gitlab.com/wambuimwangibrian',
        external: true,
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21L2.5 14l3-11 3 7h7l3-7 3 11z" />
            </svg>
        ),
    },
    {
        label: 'Twitter / X',
        value: '@mwangi_chieby',
        href: 'https://x.com/mwangi_chieby',
        external: true,
        icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        label: 'Curriculum Vitae',
        value: 'Download PDF',
        href: '/assets/MWANGI-BRIAN-CV.pdf',
        download: 'MWANGI-BRIAN-CV.pdf',
        external: false,
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
    },
];

const Contact: React.FC = () => {
    return (
        <section id="contact" className="py-24 lg:py-32 border-b border-border">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">

                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                    {/* Left — CTA copy */}
                    <div>
                        <p className="section-label mb-3">Get in Touch</p>
                        <h2 className="text-3xl md:text-4xl font-bold text-accent tracking-tight mb-6">
                            Let's work<br />together.
                        </h2>
                        <div className="space-y-4 text-muted text-base leading-relaxed">
                            <p>
                                I'm open to full-time engineering roles, contract engagements, and collaborative
                                projects that push meaningful technical problems forward.
                            </p>
                            <p>
                                If you're building something that requires solid backend architecture, a team
                                player who codes and thinks about systems, or a technical lead who can also
                                mentor — I'd like to hear about it.
                            </p>
                        </div>

                        <div className="mt-10 pt-8 border-t border-border">
                            <p className="text-xs text-muted uppercase tracking-wider font-medium mb-3">Based in</p>
                            <p className="text-sm text-accent font-medium">Nairobi, Kenya</p>
                            <p className="text-xs text-muted mt-1">Open to remote, hybrid, and relocation</p>
                        </div>
                    </div>

                    {/* Right — contact rows */}
                    <div>
                        {contactLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                {...('download' in link ? { download: link.download } : {})}
                                className="contact-row"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-muted">{link.icon}</span>
                                    <div>
                                        <p className="text-xs text-muted uppercase tracking-wider font-medium">{link.label}</p>
                                        <p className="text-sm text-accent font-medium mt-0.5">{link.value}</p>
                                    </div>
                                </div>
                                <svg className="w-4 h-4 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;