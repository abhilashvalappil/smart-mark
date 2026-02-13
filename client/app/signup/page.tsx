"use client";

import React, { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase-browser";
import Link from 'next/link';
import { useRouter } from "next/navigation";

export default function SignUpPage() {
    const supabase = createClient();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                router.push("/dashboard");
            }
        };
        checkUser();
    }, [supabase, router]);

    const handleGoogleSignUp = async () => {
        try {
            setIsLoading(true);
            const searchParams = new URLSearchParams(window.location.search);
            const next = searchParams.get('next') || '/dashboard';

            await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`
                }
            })
        } catch (error) {
            console.log(error);
            setIsLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center bg-slate-50 overflow-hidden font-sans selection:bg-indigo-100 selection:text-indigo-700">
            {/* Creative Animated Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-yellow-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
                <div className="absolute -bottom-32 left-20 w-[600px] h-[600px] bg-pink-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />
                <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-indigo-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-3000" />
                <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />
            </div>

            {/* Signup Card */}
            <div className="relative z-10 w-full max-w-md p-6">
                <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white p-8 md:p-10 relative overflow-hidden transition-transform hover:scale-[1.005] duration-500">

                    {/* Top Gradient Accent */}
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

                    <div className="flex flex-col items-center mb-10">
                        <div className="h-16 w-16 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 transform -rotate-3 mb-6 group transition-all hover:rotate-3 hover:scale-105">
                            <span className="text-white text-2xl font-bold">SM</span>
                        </div>
                        <h1 className="text-3xl font-bold text-slate-800 mb-2 tracking-tight">Create Account</h1>
                        <p className="text-slate-500 text-center max-w-[260px]">
                            Join Smart Mark designed to help you organize your digital life.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <button
                            onClick={handleGoogleSignUp}
                            disabled={isLoading}
                            className="group relative w-full flex items-center justify-center gap-3 bg-white border border-slate-200 hover:border-indigo-100 rounded-xl px-6 py-4 text-slate-700 font-semibold transition-all duration-300 hover:bg-slate-50/80 hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 active:translate-y-0"
                        >
                            {isLoading ? (
                                <div className="h-6 w-6 border-[3px] border-slate-200 border-t-indigo-600 rounded-full animate-spin" />
                            ) : (
                                <>
                                    <svg className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                    <span className="relative">Sign up with Google</span>
                                </>
                            )}
                        </button>
                    </div>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-slate-500">
                            Already have an account?{' '}
                            <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                                Sign in
                            </Link>
                        </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100 flex justify-center gap-6 text-xs font-medium text-slate-400">
                        <a href="#" className="hover:text-indigo-500 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-indigo-500 transition-colors">Privacy Policy</a>
                    </div>
                </div>

                <div className="mt-8 text-center text-slate-400 text-sm font-medium">
                    © {new Date().getFullYear()} Smart Mark
                </div>
            </div>

            <style jsx global>{`
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-3000 {
                    animation-delay: 3s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </div>
    );
}
