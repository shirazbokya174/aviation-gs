import Link from 'next/link';
import { HeroGrid } from '@/components/HeroGrid';

export default function LandingPage() {
    return (
        <div className="relative flex flex-col items-center justify-center px-6 lg:px-12 py-20 lg:py-32 min-h-[calc(100vh-140px)] overflow-hidden bg-black text-white">
            <HeroGrid />

            {/* Ambient Spotlight */}
            <div className="absolute top-[-20%] left-1/4 w-[1000px] h-[1000px] bg-white/5 blur-[150px] rounded-full pointer-events-none"></div>

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-12">

                {/* Left Column: Text Content */}
                <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold tracking-tighter text-white leading-[1.05]">
                        Guaranteed<br />
                        <span className="text-red-500 font-light italic">FAA </span><span className="text-red-600 font-bold">Pass Rate<sup className="text-2xl top-[-1em]">™</sup></span>
                    </h1>

                    <p className="max-w-xl text-lg md:text-xl leading-relaxed text-slate-400">
                        Stop relying on outdated textbooks —<br />
                        Experience the modern way to conquer your written exams. Master the skies with our interactive training platform.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row gap-6 items-center sm:items-start pt-4">
                        <Link href="/signup" className="inline-flex h-14 items-center justify-center rounded-xl bg-red-600 px-8 text-base font-bold text-white shadow-[0_0_30px_-5px_rgba(220,38,38,0.5)] transition-all hover:scale-105 hover:bg-red-500 active:scale-95">
                            Book a Demo
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        </Link>
                        <Link href="#courses" className="inline-flex h-14 items-center justify-center px-6 text-base font-semibold text-white hover:text-slate-300 transition-colors">
                            Learn More
                        </Link>
                    </div>
                </div>

                {/* Right Column: "From this -> To this" Cards */}
                <div className="flex-1 w-full max-w-2xl relative animate-in fade-in slide-in-from-right-8 duration-1000 delay-300 fill-mode-both">
                    {/* The connector container matching Titan X */}
                    <div className="absolute -top-10 left-0 right-0 hidden md:flex items-center justify-between px-16 text-slate-500 font-mono text-sm z-20">
                        <span className="flex-1 text-center">From this</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-600/50"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        <span className="flex-1 text-center text-white font-semibold">To this</span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 pt-4">
                        {/* 'From this' Card */}
                        <div className="flex-1 bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group transition-all duration-300 hover:border-white/10">
                            <div className="grid grid-cols-1 gap-4 relative z-10">
                                <div className="bg-gradient-to-br from-red-950/40 to-[#1A1A1A] rounded-2xl p-5 flex flex-col justify-end aspect-[1.2] border border-red-900/10">
                                    <span className="text-xs text-slate-500 mb-auto">Study Time</span>
                                    <span className="text-[2.2rem] font-bold text-white tracking-tighter">6 Mos</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-[#1A1A1A] rounded-2xl p-4 flex flex-col justify-end aspect-square border border-white/5">
                                        <span className="text-[10px] text-slate-500 mb-auto">Pass Rate</span>
                                        <span className="text-2xl font-bold text-slate-400 tracking-tighter">45%</span>
                                    </div>
                                    <div className="bg-[#1A1A1A] rounded-2xl p-4 flex flex-col justify-end aspect-square border border-white/5">
                                        <span className="text-[10px] text-slate-500 mb-auto">Retakes</span>
                                        <span className="text-2xl font-bold text-slate-400 tracking-tighter">3</span>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-red-950/40 to-[#1A1A1A] rounded-2xl p-4 flex flex-col justify-end aspect-[2.5] border border-red-900/10">
                                    <span className="text-xs text-slate-500 mb-auto">Total Cost</span>
                                    <div className="flex justify-between items-end">
                                        <span className="text-3xl font-bold text-slate-400 tracking-tighter">$4.5k</span>
                                        <div className="text-right">
                                            <span className="text-[10px] text-slate-500 block">Period</span>
                                            <span className="text-sm font-bold text-slate-400">Est.</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 'To this' Card */}
                        <div className="flex-1 bg-[#161616]/90 backdrop-blur-md border border-white/10 rounded-[2rem] p-6 shadow-[0_0_50px_-12px_rgba(220,38,38,0.15)] relative overflow-hidden group transition-all duration-300 hover:border-red-500/30">
                            <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="grid grid-cols-1 gap-4 relative z-10">
                                <div className="bg-gradient-to-br from-red-950/80 via-red-900/20 to-[#1A1A1A] rounded-2xl p-5 flex flex-col justify-end aspect-[1.2] border border-red-500/20 shadow-inner">
                                    <span className="text-xs text-red-300 mb-auto">Study Time</span>
                                    <span className="text-[2.2rem] font-bold text-white tracking-tighter">4 Wks</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-[#1F1A1A] rounded-2xl p-4 flex flex-col justify-end aspect-square border border-red-900/30">
                                        <span className="text-[10px] text-red-300/70 mb-auto">Pass Rate</span>
                                        <span className="text-2xl font-bold text-white tracking-tighter">99%</span>
                                    </div>
                                    <div className="bg-[#1F1A1A] rounded-2xl p-4 flex flex-col justify-end aspect-square border border-red-900/30">
                                        <span className="text-[10px] text-red-300/70 mb-auto">Retakes</span>
                                        <span className="text-2xl font-bold text-white tracking-tighter">0</span>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-red-950/80 via-red-900/20 to-[#1A1A1A] rounded-2xl p-4 flex flex-col justify-end aspect-[2.5] border border-red-500/20 shadow-inner">
                                    <span className="text-xs text-red-300 mb-auto">Total Cost</span>
                                    <div className="flex justify-between items-end">
                                        <span className="text-3xl font-bold text-white tracking-tighter">$980</span>
                                        <div className="text-right">
                                            <span className="text-[10px] text-red-300/70 block">Period</span>
                                            <span className="text-sm font-bold text-white">Est.</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
