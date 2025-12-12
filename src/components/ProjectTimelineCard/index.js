// Write your code here

// import { Chrono } from "react-chrono";
import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = props => {
  const {eachtProjectDetails} = props
  const {imageUrl, projectTitle, duration, description, projectUrl, id} =
    eachtProjectDetails

  return (
    <div className="project-bg-container">
      <img src={imageUrl} alt="project" className="image" />
      <div className="project-flex-container">
        <h1 className="project-head">{projectTitle}</h1>
        <p className="project-duration">
          <AiFillCalendar /> {duration}
        </p>
      </div>
      <p className="project-discription">{description}</p>
      <a href={projectUrl} className="href">
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
