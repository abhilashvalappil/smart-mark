export default function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
            <div className="mb-6 rounded-full bg-blue-50 p-6">
                <svg
                    className="h-16 w-16 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    />
                </svg>
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">
                No bookmarks yet
            </h3>
            <p className="max-w-sm text-sm text-gray-600">
                Start building your collection by adding your first bookmark above.
                Save articles, videos, and websites you want to revisit.
            </p>
        </div>
    );
}
