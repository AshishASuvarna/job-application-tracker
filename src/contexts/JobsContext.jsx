import { createContext, useContext, useState, useEffect } from 'react';
const DummyJobs = [{
    id: "1",
    company: "Google",
    position: "Frontend Developer Intern",
    status: "APPLIED",
    applicationDate: "2025-01-12",
    jobType: "INTERNSHIP",
    location: "Mountain View, CA",
    notes: "Applied via careers site",
},
{
    id: "2",
    company: "Amazon",
    position: "Software Engineer I",
    status: "INTERVIEW",
    applicationDate: "2025-01-08",
    jobType: "FULL_TIME",
    location: "Seattle, WA",
    notes: "Recruiter reached out for phone screen",
},
{
    id: "3",
    company: "Netflix",
    position: "React UI Engineer",
    status: "REJECTED",
    applicationDate: "2025-01-05",
    jobType: "FULL_TIME",
    location: "Los Gatos, CA",
    notes: "Rejected after technical assessment",
}];

const JobsContext = createContext();

export function JobsProvider({ children }) {
    const [jobs, setJobs] = useState(() => {    //Using a function () => { ... } means it runs only once when the app loads, not on every re-render.
        const savedJobs = localStorage.getItem('jobs');
        if (savedJobs) {
            return JSON.parse(savedJobs);
        }
        return DummyJobs;
    });
    useEffect(() => {
        localStorage.setItem("jobs", JSON.stringify(jobs));
    }, [jobs]);

    function addJob(jobData) {
        //add job
        const newJob = {
            id: Date.now().toString(),
            ...jobData
        };
        setJobs((prevJobs) => [newJob, ...prevJobs])
    }

    function updateJob(id, updateJob) {
        //update job
        setJobs(prev => prev.map(job => job.id === id ? { ...job, ...updateJob } : job))
    }

    function deleteJob(id) {
        //delete job

        setJobs(prev => prev.filter(job => job.id !== id))
    }

    function getJobByID(id) {
        return jobs.find(job => job.id === id);
    }

    const value = {
        jobs,
        addJob,
        updateJob,
        deleteJob,
        getJobByID
    };
    return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>;
}

export function useJobs() {
    const context = useContext(JobsContext);
    if (!context) {
        throw new Error("useJobs must be used within a JobsProvider");
    }
    return context;
}