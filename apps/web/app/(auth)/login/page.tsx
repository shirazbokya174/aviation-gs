'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';

export default function LoginPage() {
    const router = useRouter();
    const supabase = createClient();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // 1. Authenticate with Supabase
            const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (authError) throw authError;

            // 2. Fetch the user's role from the "users" table
            const { data: userData, error: dbError } = await supabase
                .from('users')
                .select('role')
                .eq('id', authData.user.id)
                .single();

            if (dbError) {
                console.error("Failed to fetch user role:", dbError);
                throw new Error("Unable to verify user role. Please contact support.");
            }

            // 3. Redirect to the appropriate dashboard
            const role = userData.role;
            if (role === 'super_admin' || role === 'admin') {
                router.push('/admin');
            } else if (role === 'teacher') {
                router.push('/teacher');
            } else {
                router.push('/student');
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-sm mx-auto shadow-2xl border-slate-200/60 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
            <CardHeader className="space-y-2 pb-6">
                <div className="flex justify-center mb-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white h-6 w-6"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-1 .1-1.3.5l-1 1c-.3.3-.3.9.1 1.1L6 11l-3.5 3.5c-.4.4-.4 1 0 1.4l2.6 2.6c.4.4 1 .4 1.4 0L10 15l2.2 3.4c.2.4.8.4 1.1.1l1-1c.4-.3.6-.8.5-1.3z" /></svg>
                    </div>
                </div>
                <CardTitle className="text-2xl text-center font-bold tracking-tight">Welcome back</CardTitle>
                <CardDescription className="text-center">Enter your credentials to access the portal.</CardDescription>
            </CardHeader>
            <form onSubmit={handleLogin}>
                <CardContent className="grid gap-5">
                    {error && <div className="text-sm font-medium text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="m@example.com"
                            required
                            className="bg-white/50 dark:bg-slate-950/50"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            required
                            className="bg-white/50 dark:bg-slate-950/50"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4 pt-2">
                    <Button type="submit" className="w-full shadow-md transition-all hover:shadow-lg active:scale-[0.98]" disabled={loading}>
                        {loading ? 'Authenticating...' : 'Sign in'}
                    </Button>
                    <div className="text-sm text-center text-muted-foreground w-full">
                        Don&apos;t have an account?{' '}
                        <Link href="/signup" className="underline underline-offset-4 font-semibold text-primary transition-colors hover:text-blue-600">
                            Contact Admin
                        </Link>
                    </div>
                </CardFooter>
            </form>
        </Card>
    );
}
