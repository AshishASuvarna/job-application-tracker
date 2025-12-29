import { useJobs } from "../contexts/JobsContext"
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    LineChart,
    Line,
} from "recharts";


export default function AnalyticsPage() {
    const { jobs } = useJobs()
    const STATUS_ORDER = ["APPLIED", "INTERVIEWED", "OFFERED", "REJECTED"];
    const statusData = STATUS_ORDER.map((status) => ({
        name: status,
        value: jobs.filter((job) => job.status === status).length,
    }));

    const monthlyMap = {}
    jobs.forEach((job) => {
        if (!job.applicationDate) return;

        const monthKey = job.applicationDate.slice(0, 7); // "YYYY-MM"
        monthlyMap[monthKey] = (monthlyMap[monthKey] || 0) + 1;
    });

    const monthlyData = Object.keys(monthlyMap)
        .sort() // sorts by month string correctly
        .map((month) => ({ month, count: monthlyMap[month] }));

    const mostCommonStatus = statusData.reduce(
        (best, cur) => (cur.value > best.value ? cur : best),
        { name: "N/A", value: 0 }
    );


    return (
        <div className="page">
            <div className="stats-grid">
                <div className="stat-card">
                    <p className="stat-label">Total Jobs</p>
                    <h2 className="stat-value">{jobs.length}</h2>
                </div>

                <div className="stat-card">
                    <p className="stat-label">Most Common Status</p>
                    <h2 className="stat-value">{mostCommonStatus.name}</h2>
                </div>
            </div>
            <div className="analytics-card">
                <h2 className="section-title">Applications by Status</h2>

                <div className="chart-wrap">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={statusData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="value" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="analytics-card">
                <h2 className="section-title">Applications Over Time</h2>

                {monthlyData.length === 0 ? (
                    <p className="muted">No application dates yet.</p>
                ) : (
                    <div className="chart-wrap">
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Line type="monotone" dataKey="count" strokeWidth={2} dot />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>


        </div>
    )
}