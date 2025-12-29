import { useJobs } from '../contexts/JobsContext'
import { useNavigate, useParams } from 'react-router-dom'
import JobForm from '../components/jobs/JobForm'


export default function EditJobPage() {
    const { id } = useParams()
    const { getJobByID, updateJob } = useJobs()

    const job = getJobByID(id)
    const navigate = useNavigate()
    if (!job) {
        return (
            <div>
                <p>Job not found</p>
                <button className="btn secondary" onClick={() => navigate("/jobs")}> Back to Jobs</button>
            </div>
        )

    }

    function handleUpdate(values) {

        updateJob(id, values)
        navigate(`/jobs/${id}`)
    }
    return (
        <div className="page">
            <h1>Edit Job</h1>
            <JobForm initialValues={job} onSubmit={handleUpdate} submitText="Save"></JobForm>
        </div>
    )
}