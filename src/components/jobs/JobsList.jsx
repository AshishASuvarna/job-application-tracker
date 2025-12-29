import { Link } from "react-router-dom";

export default function JobsList({ jobs }) {
    if (!jobs) {
        return <p>No jobs available</p>
    }
    return (
        <div style={{ display: "grid", gap: "12px" }}>
            {jobs.map((job) => (
                <div className="job-card" key={job.id}>
                    <h3 >{job.position} at {job.company}</h3>
                    <p >Status: {job.status}</p>
                    <p >Applied on: {job.applicationDate}</p>
                    <p >Type: {job.jobType}</p>
                    <p >Location: {job.location}</p>
                    <p >Notes: {job.notes}</p>

                    <div >
                        <Link to={`/jobs/${job.id}`}>View Details</Link>
                    </div>
                </div>
            ))}
        </div>
    )
}