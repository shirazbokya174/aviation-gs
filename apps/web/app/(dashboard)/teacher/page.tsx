export default function TeacherDashboardPage() {
    return (
        <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <h1 className="text-2xl font-bold tracking-tight">Instructor Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
                <div className="rounded-xl border bg-card text-card-foreground shadow">
                    <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium">My Courses</h3>
                    </div>
                    <div className="p-6 pt-0">
                        <div className="text-2xl font-bold">4</div>
                    </div>
                </div>
                <div className="rounded-xl border bg-card text-card-foreground shadow">
                    <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium">Total Students</h3>
                    </div>
                    <div className="p-6 pt-0">
                        <div className="text-2xl font-bold">450</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
