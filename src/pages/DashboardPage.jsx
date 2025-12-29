import { useJobs } from '../contexts/JobsContext';
import { useNavigate } from 'react-router-dom'

export default function DashboardPage() {
    const { jobs } = useJobs();
    const navigate = useNavigate();
    const counts = {
        TOTAL: jobs.length,
        APPLIED: 0,
        INTERVIEWED: 0,
        OFFERED: 0,
        REJECTED: 0,
    };
    jobs.forEach((job) => {
        if (counts[job.status] !== undefined) {
            counts[job.status] += 1;
        }
    })
    const recentJobs = [...jobs]
        .sort((a, b) => {
            const aTime = a.applicationDate ? new Date(a.applicationDate).getTime() : 0;
            const bTime = b.applicationDate ? new Date(b.applicationDate).getTime() : 0;
            return bTime - aTime;
        })
        .slice(0, 5);

    return (
        <div className="page">
            <div className="page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome to your dashboard!</p>
                </div>
                <button className="btn primary" onClick={() => navigate("/jobs/new")}> + Add New Job</button>
            </div>
            <div className="stats-grid">
                <div className="stat-card clickable" onClick={() => navigate("/jobs")}>
                    <p className="stat-label">Total</p>
                    <h2 className="stat-value">{counts.TOTAL}</h2>
                </div>

                <div className="stat-card clickable" onClick={() => navigate("/jobs?status=APPLIED")}>
                    <p className="stat-label">Applied</p>
                    <h2 className="stat-value">{counts.APPLIED}</h2>
                </div>

                <div className="stat-card clickable" onClick={() => navigate("/jobs?status=INTERVIEWED")}>
                    <p className="stat-label">Interviewed</p>
                    <h2 className="stat-value">{counts.INTERVIEWED}</h2>
                </div>

                <div className="stat-card clickable" onClick={() => navigate("/jobs?status=OFFERED")}>
                    <p className="stat-label">Offered</p>
                    <h2 className="stat-value">{counts.OFFERED}</h2>
                </div>

                <div className="stat-card clickable" onClick={() => navigate("/jobs?status=REJECTED")}>
                    <p className="stat-label">Rejected</p>
                    <h2 className="stat-value">{counts.REJECTED}</h2>
                </div>
            </div>
            <div className="recent-card">
                <h2 className="section-title">Recent Applications</h2>

                {recentJobs.length === 0 ? (
                    <p className="muted">No jobs yet.</p>
                ) : (
                    <div className="recent-list">
                        {recentJobs.map((job) => (
                            <div key={job.id} className="recent-item clickable" onClick={() => navigate(`/jobs/${job.id}`)}>
                                <div>
                                    <p className="recent-title">
                                        {job.position} <span className="muted">@ {job.company}</span>
                                    </p>
                                    <p className="muted small">
                                        {job.applicationDate || "No date"}
                                    </p>
                                </div>

                                <span className={`status-pill ${job.status.toLowerCase()}`}>{job.status}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}