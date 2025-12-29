import { useJobs } from '../contexts/JobsContext'
import { useNavigate } from 'react-router-dom'
import JobForm from '../components/jobs/JobForm'


export default function JobFormPage() {
    const { addJob } = useJobs()
    const navigate = useNavigate()

    function handleCreate(values) {
        addJob(values)
        navigate('/jobs')
    }
    return (
        <div className="page">
            <h1>Add New Job</h1>
            <JobForm onSubmit={handleCreate} submitText="Create Job"></JobForm>
        </div>
    )
}