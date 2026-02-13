"use client";

import { Bookmark } from "@/types/bookmark";
import { formatDistanceToNow } from "@/lib/date-utils";
import { useState } from "react";

interface BookmarkCardProps {
    bookmark: Bookmark;
    onDelete: (bookmark: Bookmark) => void;
    isDeleting?: boolean;
}

export default function BookmarkCard({
    bookmark,
    onDelete,
    isDeleting = false,
}: BookmarkCardProps) {
    const getDomain = (url: string) => {
        try {
            return new URL(url).hostname.replace("www.", "");
        } catch {
            return url;
        }
    };

    return (
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1">
            <div className="space-y-4">
                {/* Title & URL */}
                <div className="space-y-2">
                    <h3 className="line-clamp-1 text-lg font-bold text-gray-900 leading-tight">
                        {bookmark.title}
                    </h3>
                    <a
                        href={bookmark.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-indigo-600"
                    >
                        <div className="p-1.5 bg-gray-50 rounded-lg group-hover/link:bg-indigo-50 transition-colors">
                            <svg
                                className="h-4 w-4 flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                                />
                            </svg>
                        </div>
                        <span className="line-clamp-1 font-medium">{getDomain(bookmark.url)}</span>
                        <svg
                            className="h-3 w-3 opacity-0 transition-all -translate-x-2 group-hover/link:translate-x-0 group-hover/link:opacity-100"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                        </svg>
                    </a>
                </div>

                {/* Footer: Timestamp & Delete */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {formatDistanceToNow(bookmark.created_at)}
                    </div>

                    <button
                        onClick={() => onDelete(bookmark)}
                        disabled={isDeleting}
                        className="group/del rounded-xl p-2.5 text-gray-400 transition-all hover:bg-red-50 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                        title="Delete bookmark"
                    >
                        {isDeleting ? (
                            <div className="h-5 w-5 animate-spin rounded-full border-2 border-red-500 border-t-transparent" />
                        ) : (
                            <svg
                                className="h-5 w-5 transition-transform group-hover/del:scale-110"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
