export default function LoadingSkeleton() {
    return (
        <div className="space-y-4">
            {[1, 2, 3].map((i) => (
                <div
                    key={i}
                    className="animate-pulse rounded-lg border border-gray-200 bg-white p-5"
                >
                    <div className="space-y-3">
                        <div className="h-6 w-3/4 rounded-lg bg-gray-200" />
                        <div className="h-4 w-1/2 rounded-lg bg-gray-100" />
                        <div className="flex items-center justify-between pt-2">
                            <div className="h-3 w-20 rounded-lg bg-gray-100" />
                            <div className="h-8 w-8 rounded-lg bg-gray-100" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
