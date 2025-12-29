import JobsList from '../components/jobs/JobsList'
import { useJobs } from '../contexts/JobsContext'
import { useSearchParams } from 'react-router-dom'




export default function JobsPage() {
    const { jobs } = useJobs();
    const [searchParams] = useSearchParams();
    const statusParam = searchParams.get("status");
    const filteredJobs = statusParam ? jobs.filter((job) => job.status === statusParam) : jobs;

    return (
        <section>
            <div className="page">
                <h1>All Jobs</h1>
                {statusParam && (
                    <p className="muted">
                        Showing jobs with status: <strong>{statusParam}</strong>
                    </p>
                )}
                <JobsList jobs={filteredJobs} />
            </div>
        </section>
    )
}