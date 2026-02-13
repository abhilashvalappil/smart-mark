"use client";

import { useState } from "react";
import { BookmarkFormData, BookmarkFormErrors } from "@/types/bookmark";

interface AddBookmarkFormProps {
    onSubmit: (data: BookmarkFormData) => Promise<void>;
    isLoading: boolean;
}

export default function AddBookmarkForm({
    onSubmit,
    isLoading,
}: AddBookmarkFormProps) {
    const [formData, setFormData] = useState<BookmarkFormData>({
        title: "",
        url: "",
    });
    const [errors, setErrors] = useState<BookmarkFormErrors>({});

    const validateUrl = (url: string): boolean => {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        const newErrors: BookmarkFormErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = "Title is required";
        }

        if (!formData.url.trim()) {
            newErrors.url = "URL is required";
        } else if (!validateUrl(formData.url)) {
            newErrors.url = "Please enter a valid URL (e.g., https://example.com)";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Clear errors and submit
        setErrors({});
        await onSubmit(formData);

        // Reset form on success
        setFormData({ title: "", url: "" });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                {/* URL Input */}
                <div className="space-y-2">
                    <label htmlFor="url" className="block text-sm font-medium text-gray-700">
                        URL <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="url"
                        value={formData.url}
                        onChange={(e) => {
                            setFormData({ ...formData, url: e.target.value });
                            if (errors.url) setErrors({ ...errors, url: undefined });
                        }}
                        placeholder="https://example.com"
                        className={`w-full rounded-lg border ${errors.url ? "border-red-500" : "border-gray-300"
                            } bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                        disabled={isLoading}
                    />
                    {errors.url && (
                        <p className="text-xs text-red-500">{errors.url}</p>
                    )}
                </div>

                {/* Title Input */}
                <div className="space-y-2">
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                        Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        id="title"
                        value={formData.title}
                        onChange={(e) => {
                            setFormData({ ...formData, title: e.target.value });
                            if (errors.title) setErrors({ ...errors, title: undefined });
                        }}
                        placeholder="My Awesome Bookmark"
                        className={`w-full rounded-lg border ${errors.title ? "border-red-500" : "border-gray-300"
                            } bg-white px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                        disabled={isLoading}
                    />
                    {errors.title && (
                        <p className="text-xs text-red-500">{errors.title}</p>
                    )}
                </div>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        <span>Adding Bookmark...</span>
                    </div>
                ) : (
                    <div className="flex items-center justify-center gap-2">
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
                                d="M12 4v16m8-8H4"
                            />
                        </svg>
                        <span>Add Bookmark</span>
                    </div>
                )}
            </button>
        </form>
    );
}
