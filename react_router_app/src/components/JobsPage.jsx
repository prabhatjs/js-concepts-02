import React from 'react';
import { Link, useLoaderData } from 'react-router';
import './JobsPage.css'; // Import the CSS file

function JobsPage() {
    const jobsdata = useLoaderData();

    return (
        <div>
            {/* Centered Heading */}
            <h2 className="jobs-heading">Available Jobs</h2>
            
            <div className="jobs-container">
                {jobsdata.map((job) => {
                    return (
                        <Link to={job.id} key={job.id} className="job-card">
                            <h3>{job.title}</h3>
                            <p className="salary">Salary: {job.salary}</p>
                            <p className="location">Location: {job.location}</p>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

export default JobsPage;

// Loader function to fetch job data
export const jobsLoader = async () => {
    const res = await fetch('http://localhost:5000/Jobs');
    return res.json();
};
