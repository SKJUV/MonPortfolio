import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TopBar from './TopBar';
import Dock from './Dock';
import Window from '../Window/Window';
import Wallpaper from '../Wallpaper';
import { User, Code, Layout, Send, Terminal, Briefcase, MapPin, Mail, Monitor, Settings, Zap, Database, Brain, Smartphone, Github, Facebook, Twitter, Instagram, Linkedin, Globe, Cpu, Hexagon, Star, Rocket, Shield, Coffee, CheckCircle, Award, Target, BookOpen, Layers, Command, ChevronRight, Box, Activity, Play, Smile, Bot, ArrowUpRight, MessageSquare, Clock, Link } from 'lucide-react';
import './Desktop.css';
import profilePic from '../../assets/pp1.png';

// --- Perfected Content Components ---

const AboutMe = () => (
    <div className="content-wrapper text-gray-200 flex flex-col h-full custom-scrollbar">
        <h2 className="text-2xl font-black mb-4 text-white tracking-tight flex items-center gap-3 shrink-0">
            <User className="text-blue-400" size={28} /> Executive Summary
        </h2>

        <div className="flex-1 overflow-y-auto pr-3 space-y-4 pb-4">
            {/* Main Identity Card */}
            <div className="bg-white/5 p-6 @[800px]:p-8 rounded-[28px] border border-white/10 shadow-2xl relative overflow-hidden group shrink-0">
                <div className="absolute -top-10 -right-10 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-700 rotate-12">
                    <Brain size={200} />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-blue-500/20">Digital Architect</span>
                        <span className="px-3 py-1 bg-purple-500/10 text-purple-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-purple-500/20">AI Integrator</span>
                    </div>
                    <p className="adaptive-text-xl mb-4 leading-relaxed font-black text-white tracking-tight">
                        Fusionner <span className="text-blue-400">l'ingénierie critique</span> et <span className="text-purple-400">l'intelligence artificielle</span> pour concevoir le futur de l'automatisation.
                    </p>
                    <p className="adaptive-text-base text-gray-400 leading-relaxed font-medium max-w-3xl">
                        Spécialisé dans la transformation de flux complexes en architectures logicielles haute performance.
                    </p>
                </div>
            </div>

            {/* Structured Info Grid */}
            <div className="adaptive-grid gap-4">
                {/* Strategic Objectives Card */}
                <div className="bg-blue-500/5 p-6 rounded-[28px] border border-blue-500/10 flex flex-col gap-4">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 flex items-center gap-3">
                        <Target size={16} /> Strategic Focus
                    </h3>
                    <div className="space-y-4">
                        <div className="group/item">
                            <h4 className="text-white font-black text-sm mb-1 flex items-center gap-2 group-hover/item:text-blue-400 transition-colors">
                                <Zap size={14} className="text-blue-500" /> Scalable Automation
                            </h4>
                            <p className="text-xs text-gray-400 leading-relaxed font-medium">
                                Conception de systèmes capables de traiter des flux massifs.
                            </p>
                        </div>
                        <div className="group/item">
                            <h4 className="text-white font-black text-sm mb-1 flex items-center gap-2 group-hover/item:text-blue-400 transition-colors">
                                <Database size={14} className="text-blue-500" /> Data Engineering
                            </h4>
                            <p className="text-xs text-gray-400 leading-relaxed font-medium">
                                Pipelines ETL et optimisation SQL critiques.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Technical Communication Card */}
                <div className="bg-purple-500/5 p-6 rounded-[28px] border border-purple-500/10 flex flex-col gap-5">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-purple-400 flex items-center gap-3">
                        <Globe size={16} /> Communication
                    </h3>
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between text-[10px] font-black mb-2"><span className="text-white tracking-wider uppercase">Français / Natif</span><span className="text-purple-400">100%</span></div>
                            <div className="skill-bar-container h-1 bg-white/5"><div className="skill-bar-fill bg-purple-500" style={{ width: '100%' }}></div></div>
                        </div>
                        <div>
                            <div className="flex justify-between text-[10px] font-black mb-2"><span className="text-white tracking-wider uppercase">Anglais / Business</span><span className="text-purple-400">85%</span></div>
                            <div className="skill-bar-container h-1 bg-white/5"><div className="skill-bar-fill bg-purple-500" style={{ width: '85%' }}></div></div>
                        </div>
                    </div>
                </div>

                {/* Ecosystem Card */}
                <div className="bg-green-500/5 p-6 rounded-[28px] border border-green-500/10 flex flex-col gap-4 @[0px]:@[1100px]:flex hidden">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-green-400 flex items-center gap-3">
                        <Rocket size={16} /> Ecosystem
                    </h3>
                    <div className="space-y-4">
                        <p className="text-xs text-gray-400 leading-relaxed font-medium">
                            Contributeur actif chez <span className="text-blue-400 font-black">DjangoCameroun</span>.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {['BrainBurst', 'Djangognistas'].map(tag => (
                                <span key={tag} className="text-[9px] font-black bg-white/5 px-2 py-1 rounded-full border border-white/5 text-gray-500 uppercase tracking-widest">#{tag}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const Skills = () => (
    <div className="content-wrapper">
        <h2 className="text-3xl md:text-4xl font-black mb-12 text-white tracking-tight flex items-center gap-4">
            <Code className="text-green-400" size={32} /> Technical Stack
        </h2>

        <div className="adaptive-grid">
            <section className="space-y-8">
                <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500 flex items-center gap-3">
                    <Command size={18} /> Software Engineering
                </h3>
                <div className="space-y-6">
                    {[
                        { name: 'JavaScript / TypeScript', level: '92%', color: '#f7df1e' },
                        { name: 'Python (AI & Automation)', level: '88%', color: '#3776ab' },
                        { name: 'Java (Backend OOP)', level: '82%', color: '#007396' },
                        { name: 'PHP (Industrial Logic)', level: '85%', color: '#777bb4' }
                    ].map(skill => (
                        <div key={skill.name} className="group">
                            <div className="flex justify-between items-center mb-3">
                                <span className="font-black text-white text-base md:text-lg">{skill.name}</span>
                                <span className="text-[10px] font-black text-gray-500 italic uppercase">{skill.level}</span>
                            </div>
                            <div className="skill-bar-container h-1.5 bg-white/5">
                                <div className="skill-bar-fill transition-all duration-1000" style={{ width: skill.level, backgroundColor: skill.color }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500 flex items-center gap-3">
                    <Database size={18} /> Infrastructure
                </h3>
                <div className="grid grid-cols-1 gap-4">
                    <div className="bg-green-500/5 p-6 rounded-[24px] border border-green-500/10 transition-all">
                        <h4 className="text-white font-black text-lg flex items-center gap-3 mb-4">
                            <Database size={20} className="text-green-400" /> Data Architect
                        </h4>
                        <ul className="text-sm text-gray-400 space-y-2">
                            <li className="flex items-center gap-2">◈ SQL Optimization</li>
                            <li className="flex items-center gap-2">◈ ETL Pipelines</li>
                            <li className="flex items-center gap-2">◈ Secure API Design</li>
                        </ul>
                    </div>

                    <div className="bg-blue-500/5 p-6 rounded-[24px] border border-blue-500/10 transition-all">
                        <h4 className="text-white font-black text-lg flex items-center gap-3 mb-4">
                            <Shield size={20} className="text-blue-400" /> Systems
                        </h4>
                        <ul className="text-sm text-gray-400 space-y-2">
                            <li className="flex items-center gap-2">◈ Docker & Microservices</li>
                            <li className="flex items-center gap-2">◈ Linux Automation</li>
                            <li className="flex items-center gap-2">◈ Local LLM Indexing</li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    </div>
);

const Projects = () => (
    <div className="content-wrapper">
        <h2 className="text-3xl md:text-4xl font-black mb-12 text-white tracking-tight flex items-center gap-4">
            <Layout className="text-purple-400" size={32} /> Key Projects
        </h2>

        <div className="space-y-8 pb-12">
            {[
                {
                    title: "BotFi: AI Automator",
                    role: "Fullstack Bot",
                    desc: "Bot multifonctionnel Node.js conçu pour une interaction fluide et une gestion automatisée sur WhatsApp. Intègre un backend Node.js avec persistance SQLite.",
                    tech: ['Node.js', 'SQLite', 'JS'],
                    icon: <Bot size={32} />,
                    color: "text-blue-400",
                    bg: "bg-blue-500/20"
                },
                {
                    title: "Industrial Printing",
                    role: "Massive Data Processing",
                    desc: "Traitement haute fidélité de données académiques. Automatise la génération et l'impression de milliers de documents critiques.",
                    tech: ['PHP 8', 'MySQL', 'Docker'],
                    icon: <Monitor size={32} />,
                    color: "text-purple-400",
                    bg: "bg-purple-500/20"
                },
                {
                    title: "WhatsApp Ecosystem",
                    role: "Automation AI",
                    desc: "Automatisation avancée pour support client déployée sur environnements mobiles. Gestion asynchrone des flux critiques.",
                    tech: ['Python', 'Selenium', 'AsyncIO'],
                    icon: <Smartphone size={32} />,
                    color: "text-green-400",
                    bg: "bg-green-500/20"
                }
            ].map((p, i) => (
                <div key={i} className="bg-white/5 p-8 md:p-10 rounded-[32px] border border-white/10 transition-all hover:bg-white/[0.08] group relative overflow-hidden">
                    <div className="flex flex-col @[800px]:flex-row gap-8 relative z-10">
                        <div className={`w-16 h-16 md:w-20 md:h-20 ${p.bg} rounded-3xl flex items-center justify-center border border-white/10 shrink-0`}>
                            <div className={p.color}>{p.icon}</div>
                        </div>
                        <div className="flex-1">
                            <div className="flex flex-col @[600px]:flex-row justify-between items-start mb-4 gap-4">
                                <div>
                                    <h3 className="text-2xl font-black text-white tracking-tight">{p.title}</h3>
                                    <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest mt-1">{p.role}</p>
                                </div>
                                <div className="px-5 py-2 bg-white/5 text-gray-400 text-[10px] rounded-full border border-white/5 font-black uppercase tracking-widest">Project Info</div>
                            </div>
                            <p className="text-gray-400 mb-6 leading-relaxed text-base">
                                {p.desc}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {p.tech.map(t => (
                                    <span key={t} className="text-[10px] font-black bg-white/5 px-3 py-1.5 rounded-xl text-gray-500 border border-white/5">#{t}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const Vision = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <div className="content-wrapper p-12 overflow-y-auto max-h-full custom-scrollbar bg-[#050505]">
            <motion.div
                className="max-w-5xl mx-auto space-y-24 pb-20"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Section Header */}
                <motion.div variants={itemVariants} className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="h-[1px] w-12 bg-orange-500/50"></div>
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-orange-500/70">Core Values</span>
                    </div>
                    <h2 className="text-6xl font-black text-white tracking-tighter">
                        Engineering<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500/50">Philosophy.</span>
                    </h2>
                </motion.div>

                {/* Main Quote */}
                <motion.div variants={itemVariants} className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/5 to-purple-500/5 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <blockquote className="text-4xl md:text-5xl font-medium tracking-tight text-gray-200 leading-[1.1] relative z-10">
                        "La complexité est l'ennemi de la fiabilité. Ma mission est de concevoir des systèmes <span className="text-white font-black italic">simples à maintenir</span> mais <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">redoutables en performance</span>."
                    </blockquote>
                </motion.div>

                {/* Philosophy Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                        {
                            title: "Technical Excellence",
                            desc: "Je prône une ingénierie de précision où chaque ligne de code a un but. L'objectif est de bâtir des infrastructures résilientes qui minimisent la dette technique.",
                            icon: <Shield size={24} />,
                            border: "border-blue-500/10",
                            bg: "hover:bg-blue-500/[0.02]"
                        },
                        {
                            title: "Scalable Automation",
                            desc: "L'automatisation n'est pas une option, c'est un impératif. Je transforme les processus répétitifs en workflows performants pour libérer l'innovation.",
                            icon: <Zap size={24} />,
                            border: "border-purple-500/10",
                            bg: "hover:bg-purple-500/[0.02]"
                        }
                    ].map((card, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className={`p-10 rounded-[32px] border ${card.border} bg-white/[0.01] ${card.bg} transition-colors duration-500 group relative overflow-hidden`}
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                                {React.cloneElement(card.icon, { size: 120 })}
                            </div>
                            <div className="mb-8 text-gray-400 group-hover:text-white transition-colors">
                                {card.icon}
                            </div>
                            <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{card.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-lg">{card.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Strategic Vision Footer */}
                <motion.div
                    variants={itemVariants}
                    className="p-1 border border-white/5 rounded-[40px] bg-white/[0.02] overflow-hidden"
                >
                    <div className="px-12 py-16 text-center space-y-8 relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
                        <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.5em]">Vision Stratégique</h3>
                        <p className="text-2xl text-gray-300 leading-snug font-medium max-w-3xl mx-auto mt-6">
                            Apporter une expertise de pointe pour relever des défis complexes en <span className="text-white font-bold">Cloud Engineering</span>, <span className="text-white font-bold">Big Data</span> et automatisation intelligente.
                        </p>
                        <div className="flex justify-center gap-2">
                            {[1, 2, 3].map(i => <div key={i} className="w-1 h-1 rounded-full bg-blue-500/30"></div>)}
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

const Contact = () => {
    const [sent, setSent] = useState(false);
    const [activeField, setActiveField] = useState(null);

    const socials = [
        { icon: <Linkedin size={18} />, label: 'LinkedIn', color: '#0A66C2', status: 'Established', link: '#' },
        { icon: <Github size={18} />, label: 'GitHub', color: '#ffffff', status: 'Repository Active', link: '#' },
        { icon: <Mail size={18} />, label: 'Direct Mail', color: '#3b82f6', status: 'Priority Protocol', link: '#' }
    ];

    return (
        <div className="content-wrapper text-gray-200 h-full custom-scrollbar flex flex-col">
            <h2 className="text-3xl md:text-4xl font-black mb-12 text-white tracking-tight flex items-center gap-4 shrink-0">
                <MessageSquare className="text-blue-500" size={32} /> Connectivity
            </h2>

            <div className="adaptive-grid flex-1 overflow-visible pb-8">
                {/* Access Channels Section */}
                <section className="space-y-8">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-500 flex items-center gap-3">
                        <Link size={18} /> Access Channels
                    </h3>

                    <div className="space-y-4">
                        {socials.map((s) => (
                            <motion.a
                                key={s.label}
                                href={s.link}
                                whileHover={{ scale: 1.02, x: 5 }}
                                className="block rounded-[24px] bg-blue-500/5 border border-blue-500/10 p-5 group transition-all hover:bg-blue-500/10 hover:border-blue-500/30 shadow-sm"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 shadow-inner transition-all group-hover:scale-110" style={{ color: s.color }}>
                                        {s.icon}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-0.5">
                                            <h4 className="text-white font-black text-sm uppercase tracking-wider">{s.label}</h4>
                                            <ArrowUpRight size={14} className="text-blue-500 opacity-0 group-hover:opacity-40 transition-opacity" />
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{s.status}</span>
                                    </div>
                                </div>
                            </motion.a>
                        ))}
                    </div>

                    <div className="bg-blue-600/[0.03] p-6 rounded-[24px] border border-blue-500/10 space-y-4">
                        <div className="flex items-center gap-3">
                            <Zap className="text-yellow-500" size={18} />
                            <h5 className="text-[10px] font-black uppercase text-blue-400 tracking-[0.2em]">Rapid Integration</h5>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed font-medium">
                            Disponible pour des déploiements immédiats sur des architectures modernes et IA-Driven.
                        </p>
                    </div>
                </section>

                {/* Secure Uplink Section */}
                <section className="@[1100px]:col-span-2 space-y-8">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-500 flex items-center gap-3">
                        <Terminal size={18} /> Secure Message Uplink
                    </h3>

                    <div className="bg-white/5 p-8 md:p-10 rounded-[32px] border border-white/10 relative overflow-hidden flex flex-col h-full min-h-[520px] shadow-2xl">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.015] pointer-events-none text-blue-500">
                            <Send size={320} />
                        </div>

                        <div className="space-y-8 flex-1 flex flex-col relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className={`text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${activeField === 'name' ? 'text-blue-400' : 'text-gray-500'}`}>Full Identity</label>
                                    <input
                                        type="text"
                                        onFocus={() => setActiveField('name')}
                                        onBlur={() => setActiveField(null)}
                                        placeholder="Full Name"
                                        className="w-full bg-white/5 border border-white/10 rounded-[20px] py-4 px-6 text-white text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all font-bold placeholder:text-gray-800"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className={`text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${activeField === 'email' ? 'text-purple-400' : 'text-gray-500'}`}>Email Address</label>
                                    <input
                                        type="email"
                                        onFocus={() => setActiveField('email')}
                                        onBlur={() => setActiveField(null)}
                                        placeholder="professional@email.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-[20px] py-4 px-6 text-white text-sm focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all font-bold placeholder:text-gray-800"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3 flex-1 flex flex-col">
                                <label className={`text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${activeField === 'message' ? 'text-green-400' : 'text-gray-500'}`}>Project Payload</label>
                                <textarea
                                    onFocus={() => setActiveField('message')}
                                    onBlur={() => setActiveField(null)}
                                    placeholder="Describe your vision or project requirements..."
                                    className="w-full flex-1 bg-white/5 border border-white/10 rounded-[24px] p-6 text-white text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all font-bold placeholder:text-gray-800 resize-none"
                                ></textarea>
                            </div>

                            <div className="pt-8 flex items-center justify-between border-t border-white/5">
                                <div className="hidden @[700px]:flex flex-col gap-2 opacity-50">
                                    <div className="flex items-center gap-3 text-blue-400">
                                        <Globe size={14} />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Douala, Cameroon</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-purple-400">
                                        <Clock size={14} />
                                        <span className="text-[10px] font-black uppercase tracking-widest">GMT+1 Remote World Wide</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setSent(true)}
                                    className={`group px-14 py-5 ${sent ? 'bg-green-600 border-green-500/30 text-white' : 'bg-white text-black'} font-black uppercase tracking-[0.4em] text-[10px] rounded-full transition-all hover:scale-105 active:scale-95 shadow-2xl flex items-center gap-4`}
                                >
                                    <span>{sent ? 'Transmission Complete' : 'Execute Uplink'}</span>
                                    {!sent && <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                    {sent && <CheckCircle size={14} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

const TerminalApp = () => {
    const staticHistory = [
        { type: 'output', content: '🚀 SKJUVE-SHELL v2.0 initialized...', icon: <Terminal size={14} className="text-blue-400" /> },
        { type: 'input', content: 'about' },
        {
            type: 'output',
            title: 'PROFILE_IDENTITY',
            content: 'SINENG KENGNI JUVENAL\nAdvanced Software Engineer | Data Scientist | Open Source Contributor (DjangoCameroun).\nSpécialiste en automatisation industrielle et architectures Python/Django scalables.',
            icon: <User size={14} className="text-blue-400" />
        },
        { type: 'input', content: 'skills' },
        {
            type: 'output',
            title: 'TECH_CAPABILITIES',
            content: '◈ Core: JS/TS, Python, Java, PHP\n◈ UI/UX: React, Tailwind, Framer Motion\n◈ Tools: Docker, Linux, Git, LLM-Ops',
            icon: <Code size={14} className="text-green-400" />
        },
        { type: 'input', content: 'projects' },
        {
            type: 'output',
            title: 'EXECUTION_RECORDS',
            content: '✔ BotFi: Messenger AI Automator\n✔ Industrial Massive Printing\n✔ WhatsApp CRM Ecosystem',
            icon: <Box size={14} className="text-orange-400" />
        }
    ];

    return (
        <div className="terminal-container flex flex-col h-full bg-[#0a0a0c] overflow-hidden">
            <div className="terminal-body custom-scrollbar-terminal">
                <div className="space-y-6">
                    {staticHistory.map((line, i) => (
                        <div key={i}>
                            {line.type === 'input' ? (
                                <div className="flex gap-2 items-center">
                                    <span className="text-blue-400 font-bold">➜</span>
                                    <span className="text-purple-400 font-bold">~</span>
                                    <span className="text-white">{line.content}</span>
                                </div>
                            ) : (
                                <div className="flex gap-4">
                                    <div className="mt-1 opacity-50 shrink-0">{line.icon || <ChevronRight size={14} />}</div>
                                    <div className="flex-1 min-w-0">
                                        {line.title && (
                                            <div className="text-[10px] font-black text-gray-400 mb-1 tracking-widest uppercase opacity-40">
                                                // {line.title}
                                            </div>
                                        )}
                                        <div className="text-blue-50/80 whitespace-pre-wrap leading-relaxed">
                                            {line.content}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Final Prompt Line (Static) */}
                    <div className="flex items-center gap-2 pt-2">
                        <span className="text-blue-400 font-bold">➜</span>
                        <span className="text-purple-400 font-bold">~</span>
                        <div className="terminal-cursor"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- App Registration ---

const APPS = [
    { id: 'about', title: 'Summary', icon: <User size={24} />, color: '#3b82f6', component: <AboutMe /> },
    { id: 'skills', title: 'Core Tech', icon: <Code size={24} />, color: '#10b981', component: <Skills /> },
    { id: 'projects', title: 'Major Projects', icon: <Layout size={24} />, color: '#8b5cf6', component: <Projects /> },
    { id: 'experience', title: 'Philosophy', icon: <Target size={24} />, color: '#f59e0b', component: <Vision /> },
    { id: 'contact', title: 'Connectivity', icon: <Send size={24} />, color: '#ef4444', component: <Contact /> },
    { id: 'terminal', title: 'Shell Terminal', icon: <Terminal size={24} />, color: '#333', component: <TerminalApp /> }
];

// --- Profile Widget ---

const ProfileWidget = ({ hide }) => (
    <motion.div
        className="profile-widget"
        initial={{ opacity: 0, x: -50 }}
        animate={hide ? { opacity: 0, x: -150, filter: 'blur(30px)', scale: 0.9 } : { opacity: 1, x: 0, filter: 'blur(0px)', scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
        <div className="profile-card">
            <div className="profile-cover">
                <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop" alt="Cover" />
            </div>

            <div className="profile-content">
                <div className="profile-image-container">
                    <img src={profilePic} alt="Profile" className="profile-image" />
                    <div className="status-indicator"></div>
                </div>

                <div className="profile-info">
                    <div className="flex items-center mb-2">
                        <h1 className="profile-name">SINENG KENGNI JUVENAL</h1>
                    </div>
                    <p className="profile-role">Software Engineer • Data • Automation</p>
                    <div className="profile-bio mt-6">
                        Architecte logiciel spécialisé dans la transformation de données massives et la construction de systèmes d'automatisation industriels à haute fiabilité.
                    </div>

                    <div className="profile-meta mt-8">
                        <div className="flex gap-6">
                            <div className="meta-item text-base">
                                <MapPin size={24} className="text-blue-500" /> <span>Cameroon / Remote</span>
                            </div>
                            <div className="meta-item border-green-500/30 bg-green-500/5 text-base">
                                <Briefcase size={24} className="text-green-500" /> <span className="font-black text-green-400 uppercase tracking-widest text-[12px]">Open to Work</span>
                            </div>
                        </div>
                    </div>

                    <div className="mini-skills mt-8">
                        {['Software Architect', 'Data Science', 'Automation', 'DevOps'].map(skill => (
                            <span key={skill} className="text-[14px] font-black">{skill}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
);

const ProjectsCarouselWidget = ({ hide }) => {
    const projects = [
        {
            title: "BotFi: AI Automator",
            summary: "Node.js bot for seamless WhatsApp interaction & automation.",
            tech: "Node.js • SQLite",
            icon: <Bot className="text-blue-400" size={32} />
        },
        {
            title: "Industrial Printing",
            summary: "Massive scale data processing and academic document generation.",
            tech: "PHP 8 • MySQL",
            icon: <Monitor className="text-purple-400" size={32} />
        },
        {
            title: "WhatsApp CRM",
            summary: "Advanced support automation deployed on mobile environments.",
            tech: "Python • AsyncIO",
            icon: <Smartphone className="text-green-400" size={32} />
        }
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % projects.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div
            className="projects-widget"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={hide ? { opacity: 0, scale: 0.8, filter: 'blur(30px)' } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="widget-label">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Project Insights</span>
            </div>

            <div className="carousel-container">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="carousel-card flex flex-col items-center text-center"
                    >
                        <div className="p-5 bg-white/5 rounded-3xl border border-white/10 mb-6 group-hover:scale-110 transition-transform duration-500">
                            {projects[index].icon}
                        </div>
                        <h3 className="text-white font-black text-2xl tracking-tighter mb-2">{projects[index].title}</h3>
                        <p className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em] mb-6">{projects[index].tech}</p>
                        <p className="text-gray-400 text-base leading-relaxed font-medium">
                            {projects[index].summary}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="carousel-dots">
                {projects.map((_, i) => (
                    <div key={i} className={`dot ${i === index ? 'active' : ''}`} />
                ))}
            </div>
        </motion.div>
    );
};

const Desktop = () => {
    const [openWindows, setOpenWindows] = useState([]);
    const [minimizedWindows, setMinimizedWindows] = useState([]);
    const [maximizedWindows, setMaximizedWindows] = useState([]);
    const [focusedWindow, setFocusedWindow] = useState(null);
    const [selectedIcon, setSelectedIcon] = useState(null);

    const openApp = (id) => {
        if (minimizedWindows.includes(id)) {
            setMinimizedWindows(prev => prev.filter(w => w !== id));
        }
        if (!openWindows.includes(id)) {
            setOpenWindows(prev => [...prev, id]);
        }
        setFocusedWindow(id);
    };

    const closeWindow = (id) => {
        setOpenWindows(prev => prev.filter(w => w !== id));
        setMaximizedWindows(prev => prev.filter(w => w !== id));
        setMinimizedWindows(prev => prev.filter(w => w !== id));
    };

    const minimizeWindow = (id) => {
        setMinimizedWindows(prev => [...prev, id]);
        setFocusedWindow(null);
    };

    const toggleMaximize = (id) => {
        setMaximizedWindows(prev => prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]);
    };

    const focusWindow = (id) => setFocusedWindow(id);

    const anyWindowOpen = openWindows.some(id => !minimizedWindows.includes(id));
    const isFullScreenActive = openWindows.some(id => !minimizedWindows.includes(id) && maximizedWindows.includes(id));

    return (
        <div className="desktop" onClick={() => setSelectedIcon(null)}>
            <TopBar />
            <Wallpaper />
            <ProfileWidget hide={anyWindowOpen} />
            <ProjectsCarouselWidget hide={anyWindowOpen} />

            <div className="desktop-icons-triangle">
                {APPS.map((app, index) => {
                    let row, col;
                    if (index === 0) { row = 1; col = 3; }
                    else if (index < 3) { row = 2; col = index + 1; }
                    else { row = 3; col = index - 2; }
                    return (
                        <div
                            key={app.id}
                            className={`desktop-icon ${selectedIcon === app.id ? 'selected' : ''}`}
                            style={{ gridRow: row, gridColumn: col }}
                            onClick={(e) => { e.stopPropagation(); setSelectedIcon(app.id); }}
                            onDoubleClick={() => openApp(app.id)}
                        >
                            <div className="icon-bg" style={{ background: 'rgba(255,255,255,0.08)' }}>
                                {React.cloneElement(app.icon, { color: 'white', size: 32 })}
                            </div>
                            <span className="icon-text text-sm font-bold">{app.title}</span>
                        </div>
                    );
                })}
            </div>

            <div className="desktop-area">
                <AnimatePresence>
                    {openWindows.map(id => {
                        const app = APPS.find(a => a.id === id);
                        if (minimizedWindows.includes(id)) return null;
                        return (
                            <Window
                                key={id}
                                app={app}
                                isFocused={focusedWindow === id}
                                isMaximized={maximizedWindows.includes(id)}
                                onClose={closeWindow}
                                onMinimize={minimizeWindow}
                                onToggleMaximize={toggleMaximize}
                                onFocus={focusWindow}
                            />
                        );
                    })}
                </AnimatePresence>
            </div>

            <Dock
                apps={APPS.map(app => ({
                    ...app,
                    isOpen: openWindows.includes(app.id)
                }))}
                openApp={openApp}
                hide={isFullScreenActive}
            />
        </div>
    );
};

export default Desktop;
