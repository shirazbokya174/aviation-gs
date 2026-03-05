import Link from 'next/link';

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col selection:bg-red-500/30 selection:text-white bg-black font-sans text-white">
            <header className="px-6 lg:px-12 h-20 flex justify-between items-center border-b border-white/5 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
                <Link className="flex items-center justify-center font-extrabold tracking-tight text-2xl text-white transition-transform hover:scale-105" href="/">
                    AVIATION<span className="text-red-600 ml-1">GS</span>
                </Link>

                <nav className="hidden md:flex gap-8 items-center absolute left-1/2 -translate-x-1/2">
                    <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors" href="#impact">
                        Impact
                    </Link>
                    <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors" href="#platform">
                        Platform
                    </Link>
                    <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors" href="#pricing">
                        Pricing
                    </Link>
                    <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors" href="#manifesto">
                        Manifesto
                    </Link>
                </nav>

                <div className="flex items-center justify-end gap-6">
                    <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors hidden sm:flex items-center gap-2" href="/login">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><polyline points="10 17 15 12 10 7" /><line x1="15" y1="12" x2="3" y2="12" /></svg>
                        Login
                    </Link>
                    <Link className="inline-flex items-center justify-center h-10 px-6 gap-2 text-sm font-bold text-white bg-red-600 hover:bg-red-500 rounded-full transition-transform hover:scale-105" href="/signup">
                        Book a Demo
                        <span className="bg-white/20 rounded-full p-1 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        </span>
                    </Link>
                </div>
            </header>
            <main className="flex-1 flex flex-col">
                {children}
            </main>
            <footer className="flex flex-col gap-2 sm:flex-row py-8 w-full shrink-0 items-center px-4 md:px-6 border-t border-white/5 bg-black">
                <p className="text-sm text-slate-500 text-center w-full">
                    © {new Date().getFullYear()} Aviation Ground School. All rights reserved. Built for excellence.
                </p>
            </footer>
        </div>
    );
}
