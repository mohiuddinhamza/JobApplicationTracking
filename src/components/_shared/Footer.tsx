'use client'
import React from 'react'
import Link from 'next/link'
import {  Mail, Briefcase, ArrowRight, CheckCircle2, Globe } from 'lucide-react'
import { motion } from 'framer-motion'
import { BsLinkedin } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { FaPhoenixFramework } from "react-icons/fa";
import { TiSocialTwitter } from "react-icons/ti";

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="w-full bg-white dark:bg-slate-950 border-t border-gray-200 dark:border-white/10 pt-16 pb-32 md:pb-12 transition-colors font-sarif">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    
                    {/* 1. BRAND & MISSION */}
                    <div className="space-y-5">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-xl group-hover:rotate-6 transition-transform shadow-lg shadow-blue-500/20">
                                <FaPhoenixFramework size={20} className="text-white fill-white" />
                            </div>
                            <span className="font-bold text-xl tracking-tight dark:text-white">
                                Job<span className="text-blue-600">Track</span>
                            </span>
                        </Link>
                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-xs">
                            Master your career journey. Track applications, optimize resumes with AI, and land your dream role.
                        </p>
                        <div className="flex gap-3">
                            <SocialIcon icon={<FaGithub size={18} />} href="#" />
                            <SocialIcon icon={<TiSocialTwitter size={18} />} href="#" />
                            <SocialIcon icon={<BsLinkedin size={18} />} href="#" />
                        </div>
                    </div>

                    {/* 2. TRACKING TOOLS */}
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-6 text-blue-600 dark:text-blue-400">Tracker</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/applications">Active Jobs</FooterLink>
                            <FooterLink href="/interviews">Interview Prep</FooterLink>
                            <FooterLink href="/offers">Offers Received</FooterLink>
                            <FooterLink href="/archive">Application History</FooterLink>
                        </ul>
                    </div>

                    {/* 3. AI FEATURES */}
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-6 text-blue-600 dark:text-blue-400">AI Career</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/resume-ai">Resume Scanner</FooterLink>
                            <FooterLink href="/cover-letter">Cover Letter Gen</FooterLink>
                            <FooterLink href="/salary-insights">Salary Insights</FooterLink>
                            <FooterLink href="/skill-gap">Skill Gap Analysis</FooterLink>
                        </ul>
                    </div>

                    {/* 4. NEWSLETTER / UPDATES */}
                    <div className="space-y-6">
                        <h4 className="font-bold text-xs uppercase tracking-[0.2em] dark:text-white">Weekly Insights</h4>
                        <div className="relative group">
                            <input 
                                type="email" 
                                placeholder="your@email.com"
                                className="w-full bg-gray-100 dark:bg-white/5 border border-transparent focus:border-blue-500/50 rounded-2xl py-3.5 px-5 text-sm outline-none transition-all dark:text-white"
                            />
                            <button className="absolute right-1.5 top-1.5 bg-blue-600 p-2 rounded-xl hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-500/40">
                                <ArrowRight size={18} className="text-white" />
                            </button>
                        </div>
                        <div className="flex items-start gap-2 text-[11px] text-gray-400 leading-tight">
                            <CheckCircle2 size={12} className="text-green-500 mt-0.5 shrink-0" />
                            <span>Join 2,000+ developers tracking their way to success.</span>
                        </div>
                    </div>
                </div>

                {/* BOTTOM BAR: STATS & CREDITS */}
                <div className="pt-8 border-t border-gray-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-medium text-gray-500 dark:text-gray-500">
                    <div className="flex items-center gap-6">
                        <p>© {currentYear} JobTrack AI. Built by Mohi Uddin Hamza.</p>
                        <div className="hidden sm:flex items-center gap-2 group cursor-pointer">
                            <Globe size={12} className="group-hover:text-blue-500 transition-colors" />
                            <span>English (US)</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/5 border border-green-500/20 text-green-600 dark:text-green-500/80">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            API: Connected
                        </div>
                        <Link href="/privacy" className="hover:text-blue-500 transition-colors">Privacy</Link>
                        <Link href="/terms" className="hover:text-blue-500 transition-colors">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

// Reusable Footer Link with Hover Effect
const FooterLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <li>
        <Link href={href} className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all flex items-center group">
            <span className="w-0 group-hover:w-2 h-[1px] bg-blue-600 mr-0 group-hover:mr-2 transition-all duration-300"></span>
            {children}
        </Link>
    </li>
)

// Reusable Social Icon with Framer Motion
const SocialIcon = ({ icon, href }: { icon: React.ReactNode, href: string }) => (
    <motion.a 
        href={href} 
        whileHover={{ y: -3, scale: 1.1 }}
        className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
    >
        {icon}
    </motion.a>
)

export default Footer