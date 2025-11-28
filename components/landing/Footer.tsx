"use client";

import Link from 'next/link';
import { Shield, Scroll, Sword, Mail, Github, Twitter, Linkedin } from 'lucide-react';

const footerLinks = {
    product: [
        { label: 'Features', href: '#features' },
        { label: 'Agents', href: '#agents' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Demo', href: '#demo' }
    ],
    company: [
        { label: 'About', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' }
    ],
    resources: [
        { label: 'Documentation', href: '/docs' },
        { label: 'API Reference', href: '/api' },
        { label: 'Guides', href: '/guides' },
        { label: 'Support', href: '/support' }
    ],
    legal: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
        { label: 'Security', href: '/security' },
        { label: 'Cookies', href: '/cookies' }
    ]
};

const socialLinks = [
    { icon: <Twitter className="w-5 h-5" />, href: 'https://twitter.com', label: 'Twitter' },
    { icon: <Github className="w-5 h-5" />, href: 'https://github.com', label: 'GitHub' },
    { icon: <Linkedin className="w-5 h-5" />, href: 'https://linkedin.com', label: 'LinkedIn' }
];

export function Footer() {
    return (
        <footer className="relative bg-stone-950 border-t border-gold-500/20">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-grid-pattern opacity-5" />
            <div className="absolute inset-0 bg-noise opacity-10" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center">
                                <Shield className="w-7 h-7 text-stone-950" />
                            </div>
                            <span className="text-2xl font-cinzel font-bold text-gold-400">Nexora.ai</span>
                        </div>
                        <p className="text-neutral-400 mb-6 leading-relaxed">
                            Deploy legendary AI agents to conquer your business challenges and achieve unprecedented growth.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-neutral-400 hover:text-gold-400 hover:border-gold-500/50 transition-all"
                                    aria-label={social.label}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h3 className="text-gold-300 font-cinzel font-bold mb-4 flex items-center gap-2">
                            <Sword className="w-4 h-4" />
                            Product
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.product.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-neutral-400 hover:text-gold-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="text-gold-300 font-cinzel font-bold mb-4 flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            Company
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-neutral-400 hover:text-gold-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources Links */}
                    <div>
                        <h3 className="text-gold-300 font-cinzel font-bold mb-4 flex items-center gap-2">
                            <Scroll className="w-4 h-4" />
                            Resources
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-neutral-400 hover:text-gold-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h3 className="text-gold-300 font-cinzel font-bold mb-4 flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Legal
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-neutral-400 hover:text-gold-400 transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-neutral-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-neutral-500 text-sm">
                            © {new Date().getFullYear()} Nexora.ai. All rights reserved.
                        </p>
                        <div className="flex items-center gap-2 text-neutral-500 text-sm">
                            <span>Crafted with</span>
                            <span className="text-gold-400">⚔️</span>
                            <span>by the Nexora Guild</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
