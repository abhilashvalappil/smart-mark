"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase-browser";
import { Bookmark, BookmarkFormData } from "@/types/bookmark";
import Navbar from "@/components/Navbar";
import AddBookmarkForm from "@/components/AddBookmarkForm";
import BookmarkCard from "@/components/BookmarkCard";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import EmptyState from "@/components/EmptyState";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import { User } from "@supabase/supabase-js";
import { toast } from "react-hot-toast";

export default function DashboardPage() {
    const router = useRouter();
    const supabase = createClient();

    const [user, setUser] = useState<User | null>(null);
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());

    // Modal state
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [bookmarkToDelete, setBookmarkToDelete] = useState<Bookmark | null>(null);

    // Check authentication and fetch user
    useEffect(() => {
        const checkAuth = async () => {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            if (!user) {
                router.push("/login");
                return;
            }

            setUser(user);
        };

        checkAuth();
    }, [router, supabase.auth]);

    // Fetch bookmarks
    useEffect(() => {
        if (!user) return;

        const fetchBookmarks = async () => {
            setIsLoading(true);
            const { data, error } = await supabase
                .from("bookmarks")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false });

            if (error) {
                console.error("Error fetching bookmarks:", error);
            } else {
                setBookmarks(data || []);
            }
            setIsLoading(false);
        };

        fetchBookmarks();
    }, [user, supabase]);

    // Set up Realtime subscription for instant sync across tabs
    useEffect(() => {
        if (!user) return;

        const channel = supabase
            .channel("bookmarks-changes")
            .on(
                "postgres_changes",
                {
                    event: "INSERT",
                    schema: "public",
                    table: "bookmarks",
                    filter: `user_id=eq.${user.id}`,
                },
                (payload) => {
                    const newBookmark = payload.new as Bookmark;
                    setBookmarks((prev) => {
                        if (prev.some((b) => b.id === newBookmark.id)) {
                            return prev;
                        }
                        return [newBookmark, ...prev];
                    });
                }
            )
            .on(
                "postgres_changes",
                {
                    event: "UPDATE",
                    schema: "public",
                    table: "bookmarks",
                    filter: `user_id=eq.${user.id}`,
                },
                (payload) => {
                    const updatedBookmark = payload.new as Bookmark;
                    setBookmarks((prev) =>
                        prev.map((b) =>
                            b.id === updatedBookmark.id ? updatedBookmark : b
                        )
                    );
                }
            )
            .on(
                "postgres_changes",
                {
                    event: "DELETE",
                    schema: "public",
                    table: "bookmarks",
                },
                (payload) => {
                    setBookmarks((prev) =>
                        prev.filter((b) => b.id !== payload.old.id)
                    );
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user, supabase]);

    // Add bookmark with optimistic update
    const handleAddBookmark = async (formData: BookmarkFormData) => {
        if (!user) return;

        setIsSubmitting(true);

        // Optimistic update
        const tempId = `temp-${Date.now()}`;
        const optimisticBookmark: Bookmark = {
            id: tempId,
            user_id: user.id,
            title: formData.title,
            url: formData.url,
            created_at: new Date().toISOString(),
        };

        setBookmarks((prev) => [optimisticBookmark, ...prev]);

        try {
            const { data, error } = await supabase
                .from("bookmarks")
                .insert([
                    {
                        user_id: user.id,
                        title: formData.title,
                        url: formData.url,
                    },
                ])
                .select()
                .single();

            if (error) throw error;

            // Replace optimistic bookmark with real one
            setBookmarks((prev) => {
                const realBookmark = data as Bookmark;
                if (prev.some((b) => b.id === realBookmark.id)) {
                    return prev.filter((b) => b.id !== tempId);
                }
                return prev.map((b) => (b.id === tempId ? realBookmark : b));
            });

            toast.success("Bookmark added successfully!");
        } catch (error) {
            console.error("Error adding bookmark:", error);
            // Rollback optimistic update
            setBookmarks((prev) => prev.filter((b) => b.id !== tempId));
            toast.error("Failed to add bookmark. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Open delete confirmation modal
    const confirmDelete = (bookmark: Bookmark) => {
        setBookmarkToDelete(bookmark);
        setIsDeleteModalOpen(true);
    };

    // Delete bookmark with optimistic update
    const handleDeleteBookmark = async (id: string) => {
        setIsDeleteModalOpen(false);
        setDeletingIds((prev) => new Set(prev).add(id));

        // Optimistic update
        const bookmarkToDeleteRef = bookmarks.find((b) => b.id === id);
        setBookmarks((prev) => prev.filter((b) => b.id !== id));

        try {
            const { error } = await supabase.from("bookmarks").delete().eq("id", id);

            if (error) throw error;
            toast.success("Bookmark deleted");
        } catch (error) {
            console.error("Error deleting bookmark:", error);
            // Rollback optimistic update
            if (bookmarkToDeleteRef) {
                setBookmarks((prev) => [bookmarkToDeleteRef, ...prev]);
            }
            toast.error("Failed to delete bookmark");
        } finally {
            setDeletingIds((prev) => {
                const newSet = new Set(prev);
                newSet.delete(id);
                return newSet;
            });
            setBookmarkToDelete(null);
        }
    };

    if (!user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar user={user} />

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">My Bookmarks</h2>
                            <p className="mt-1 text-sm text-gray-600">
                                {isLoading ? (
                                    <span className="inline-block h-4 w-20 animate-pulse rounded bg-gray-200" />
                                ) : (
                                    <span>
                                        {bookmarks.length}{" "}
                                        {bookmarks.length === 1 ? "bookmark" : "bookmarks"} saved
                                    </span>
                                )}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Add Bookmark Form */}
                <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="mb-4 text-lg font-semibold text-gray-900">
                        Add New Bookmark
                    </h3>
                    <AddBookmarkForm onSubmit={handleAddBookmark} isLoading={isSubmitting} />
                </div>

                {/* Bookmarks List */}
                <div>
                    {isLoading ? (
                        <LoadingSkeleton />
                    ) : bookmarks.length === 0 ? (
                        <EmptyState />
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {bookmarks.map((bookmark) => (
                                <BookmarkCard
                                    key={bookmark.id}
                                    bookmark={bookmark}
                                    onDelete={() => confirmDelete(bookmark)}
                                    isDeleting={deletingIds.has(bookmark.id)}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Modals */}
                <DeleteConfirmationModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={() => {
                        if (bookmarkToDelete) {
                            handleDeleteBookmark(bookmarkToDelete.id);
                        }
                    }}
                    title={bookmarkToDelete?.title || ""}
                    isLoading={bookmarkToDelete ? deletingIds.has(bookmarkToDelete.id) : false}
                />
            </main>

            <style jsx global>{`
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        .animate-pulse-slower {
          animation: pulse-slow 12s ease-in-out infinite reverse;
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    );
}
