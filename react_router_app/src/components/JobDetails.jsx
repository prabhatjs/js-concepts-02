import React from 'react'
import { useLoaderData, useParams } from 'react-router'

function JobDetails() {
    // const {jobid}=useParams();
    const JobDeatils=useLoaderData();
  return (
    <div>
       {JobDeatils.title}<br/>
       {JobDeatils.salary}  <br/>
       {JobDeatils.location}
       
         </div>
  )
}

export default JobDetails

export const JobDetailsLoader=async({params})=>{
    const {jobid}=params;
    const res=await fetch('http://localhost:5000/Jobs/'+jobid);
    return res.json();
}
