// Write your code here
import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = props => {
  const {eachCourseDetails} = props
  const {courseTitle, duration, description, tagsList} = eachCourseDetails
  return (
    <div className="bg-course-card-container">
      <div className="para-flex-container">
        <h1 className="course-head">{courseTitle}</h1>
        <p className="course-para">
          <AiFillClockCircle /> {duration}
        </p>
      </div>
      <p className="descripstion">{description}</p>
      {tagsList.map(eachBtn => (
        <p className="btn" key={eachBtn.id}>
          {eachBtn.name}
        </p>
      ))}
    </div>
  )
}

export default CourseTimelineCard
