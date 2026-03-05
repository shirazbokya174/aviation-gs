import Link from 'next/link';
import { Home, Users, BookOpen, CreditCard, Settings, FileQuestion } from 'lucide-react';
import { UserNav } from '@/components/UserNav';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] bg-slate-50 dark:bg-slate-950">
            <div className="hidden border-r border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl md:block">
                <div className="flex h-full max-h-screen flex-col gap-4">
                    <div className="flex h-16 items-center border-b border-slate-100 dark:border-slate-800 px-6">
                        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight text-lg text-primary">
                            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Aviation GS</span>
                        </Link>
                    </div>
                    <div className="flex-1 overflow-auto py-2">
                        <nav className="grid items-start px-4 text-sm font-medium gap-1">
                            <Link
                                href="/admin"
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-500 transition-all hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-50 dark:hover:bg-slate-800"
                            >
                                <Home className="h-4 w-4" />
                                Dashboard
                            </Link>
                            <Link
                                href="/admin/students"
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-500 transition-all hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-50 dark:hover:bg-slate-800"
                            >
                                <Users className="h-4 w-4" />
                                Students
                            </Link>
                            <Link
                                href="/admin/courses"
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-500 transition-all hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-50 dark:hover:bg-slate-800"
                            >
                                <BookOpen className="h-4 w-4" />
                                Courses
                            </Link>
                            <Link
                                href="/admin/fees"
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-500 transition-all hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-50 dark:hover:bg-slate-800"
                            >
                                <CreditCard className="h-4 w-4" />
                                Fees & Payments
                            </Link>
                            <Link
                                href="/admin/quizzes"
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-500 transition-all hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-50 dark:hover:bg-slate-800"
                            >
                                <FileQuestion className="h-4 w-4" />
                                Quizzes
                            </Link>
                        </nav>
                    </div>
                </div>
            </div>
            <div className="flex flex-col relative w-full">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
                <header className="flex h-16 items-center gap-4 border-b border-slate-200/50 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md px-6 shadow-sm sticky top-0 z-10 transition-all">
                    <Link href="/" className="md:hidden flex items-center gap-2 font-bold tracking-tight text-primary">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Aviation GS</span>
                    </Link>
                    <div className="w-full flex-1">
                        {/* Search or Breadcrumbs can go here later */}
                    </div>
                    <UserNav />
                </header>
                <main className="flex flex-1 flex-col gap-6 p-6 md:p-8 lg:p-10 max-w-6xl mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}
