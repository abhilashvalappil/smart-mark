"use client";

import { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface NavbarProps {
    user: User;
}

export default function Navbar({ user }: NavbarProps) {
    const router = useRouter();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const supabase = createClient();

    const handleLogout = async () => {
        setIsLoggingOut(true);
        await supabase.auth.signOut();
        router.push("/login");
    };

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* App Title */}
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                            SM
                        </div>
                        <h1 className="text-xl font-bold text-gray-900">Smart Mark</h1>
                    </div>

                    {/* User Info & Logout */}
                    <div className="flex items-center gap-4">
                        <div className="hidden items-center gap-3 sm:flex">
                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">
                                    {user.user_metadata?.full_name || user.email?.split("@")[0]}
                                </p>
                                <p className="text-xs text-gray-500">{user.email}</p>
                            </div>
                            {user.user_metadata?.avatar_url && (
                                <img
                                    src={user.user_metadata.avatar_url}
                                    alt="User avatar"
                                    className="h-10 w-10 rounded-full border-2 border-gray-200"
                                />
                            )}
                        </div>

                        {/* Mobile: Avatar only */}
                        {user.user_metadata?.avatar_url && (
                            <img
                                src={user.user_metadata.avatar_url}
                                alt="User avatar"
                                className="h-10 w-10 rounded-full border-2 border-gray-200 sm:hidden"
                            />
                        )}

                        <button
                            onClick={handleLogout}
                            disabled={isLoggingOut}
                            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoggingOut ? (
                                <div className="flex items-center gap-2">
                                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
                                    <span className="hidden sm:inline">Logging out...</span>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <svg
                                        className="h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                        />
                                    </svg>
                                    <span className="hidden sm:inline">Logout</span>
                                </div>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
