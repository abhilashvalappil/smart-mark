"use client";

import { Bookmark } from "@/types/bookmark";
import { formatDistanceToNow } from "@/lib/date-utils";
import { useState } from "react";

interface BookmarkCardProps {
    bookmark: Bookmark;
    onDelete: (id: string) => Promise<void>;
    isDeleting?: boolean;
}

export default function BookmarkCard({
    bookmark,
    onDelete,
    isDeleting = false,
}: BookmarkCardProps) {
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const handleDelete = async () => {
        await onDelete(bookmark.id);
        setShowDeleteConfirm(false);
    };

    const getDomain = (url: string) => {
        try {
            return new URL(url).hostname.replace("www.", "");
        } catch {
            return url;
        }
    };

    return (
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="space-y-3">
                {/* Title & URL */}
                <div className="space-y-1">
                    <h3 className="line-clamp-1 text-lg font-semibold text-gray-900">
                        {bookmark.title}
                    </h3>
                    <a
                        href={bookmark.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-blue-600"
                    >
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
                        <span className="line-clamp-1">{getDomain(bookmark.url)}</span>
                        <svg
                            className="h-3 w-3 opacity-0 transition-all group-hover/link:translate-x-1 group-hover/link:opacity-100"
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
                <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-gray-500">
                        {formatDistanceToNow(bookmark.created_at)}
                    </span>

                    {!showDeleteConfirm ? (
                        <button
                            onClick={() => setShowDeleteConfirm(true)}
                            disabled={isDeleting}
                            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                            title="Delete bookmark"
                        >
                            <svg
                                className="h-5 w-5"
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
                        </button>
                    ) : (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                disabled={isDeleting}
                                className="rounded-lg px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="rounded-lg bg-red-100 px-3 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isDeleting ? (
                                    <div className="flex items-center gap-1">
                                        <div className="h-3 w-3 animate-spin rounded-full border border-red-600 border-t-transparent" />
                                        <span>Deleting...</span>
                                    </div>
                                ) : (
                                    "Delete"
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
