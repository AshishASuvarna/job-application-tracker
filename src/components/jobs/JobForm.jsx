import { useState } from 'react';

const EMPTY_FORM = {
    company: "",
    position: "",
    status: "APPLIED",
    applicationDate: "",
    jobType: "",
    location: "",
    notes: ""
}

export default function JobForm({ initialValues = EMPTY_FORM, onSubmit, submitText = "Save" }) {
    const [values, setValues] = useState(initialValues);

    function handleChange(e) {
        const { name, value } = e.target;
        setValues(preValues => ({ ...preValues, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit(values);
    }
    return (
        <form onSubmit={handleSubmit} className="job-form">
            <div className="form-group">
                <label>Company</label>
                <input
                    type="text"
                    name="company"
                    placeholder="e.g. Google"
                    value={values.company}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Position</label>
                <input
                    type="text"
                    name="position"
                    placeholder="e.g. Frontend Developer"
                    value={values.position}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Status</label>
                <select
                    name="status"
                    value={values.status}
                    onChange={handleChange}
                >
                    <option value="APPLIED">Applied</option>
                    <option value="INTERVIEWED">Interviewed</option>
                    <option value="OFFERED">Offered</option>
                    <option value="REJECTED">Rejected</option>
                </select>
            </div>

            <div className="form-group">
                <label>Application Date</label>
                <input
                    type="date"
                    name="applicationDate"
                    value={values.applicationDate}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Job Type</label>
                <select
                    name="jobType"
                    value={values.jobType}
                    onChange={handleChange}
                >
                    <option value="">Select job type</option>
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="INTERNSHIP">Internship</option>
                    <option value="CONTRACT">Contract</option>
                </select>
            </div>

            <div className="form-group">
                <label>Location</label>
                <input
                    type="text"
                    name="location"
                    placeholder="e.g. Remote / New York"
                    value={values.location}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Notes</label>
                <textarea
                    name="notes"
                    placeholder="Any additional notes..."
                    value={values.notes}
                    onChange={handleChange}
                    rows="4"
                />
            </div>

            <button type="submit">{submitText}</button>
        </form>
    )
}