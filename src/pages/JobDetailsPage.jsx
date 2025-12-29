import { useJobs } from '../contexts/JobsContext'
import { useParams, useNavigate } from 'react-router-dom'



export default function JobDetailsPage() {
    const { id } = useParams() // Extract id from the URL parameters
    const navigate = useNavigate()
    const { jobs, getJobByID, deleteJob } = useJobs()

    const job = getJobByID(id)

    // handle job not found
    if (!job) {
        return (
            <div>
                <p>Job not found</p>
                <button onClick={() => navigate("/jobs")}> Back to Jobs</button>
            </div>
        )
    }

    function handleDeleteJob() {
        const confirmDelete = window.confirm("Are you sure you want to delete this job?")

        if (confirmDelete) {
            deleteJob(id)
            navigate("/jobs")
        }
    }
    return (
        <div className="page">
            <div className="job-details">
                <h1>Job Details</h1>
                <h2>{job.position} at {job.company}</h2>
                <p>Status: {job.status}</p>
                <p>Applied on: {job.applicationDate}</p>
                <p>Type: {job.jobType}</p>
                <p>Location: {job.location}</p>
                <p>Notes: {job.notes}</p>

                <div style={{ marginTop: '16px' }}>
                    <button onClick={() => navigate(`/jobs/${id}/edit`)} className="btn btn-primary">Edit</button>
                    <button onClick={handleDeleteJob} className="btn danger">Delete</button>
                </div>
            </div>
        </div>
    )
}