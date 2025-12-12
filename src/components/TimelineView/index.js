// Write your code here
import {Component} from 'react'
import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'
import './index.css'

class TimelineView extends Component {
  render() {
    const {timelineItemsList} = this.props

    const filterProjectList = timelineItemsList.filter(
      eachItem => eachItem.categoryId === 'PROJECT',
    )

    const filterCourseList = timelineItemsList.filter(
      eachItem => eachItem.categoryId === 'COURSE',
    )

    // 🔥 Build alternate list: Course → Project → Course → Project
    const mergedList = []
    const maxLength = Math.max(
      filterCourseList.length,
      filterProjectList.length,
    )

    for (let i = 0; i < maxLength; i += 1) {
      if (filterCourseList[i]) {
        mergedList.push({
          type: 'course',
          data: filterCourseList[i],
        })
      }
      if (filterProjectList[i]) {
        mergedList.push({
          type: 'project',
          data: filterProjectList[i],
        })
      }
    }

    const listItems = timelineItemsList.map(eachitem => ({
      title: eachitem.title,
    }))
    // console.log(listItems)

    return (
      <div className="bg-container">
        <div className="journey-container">
          <h1 className="jorney-heading">
            MY JOURNEY OF
            <br /> CCBP 4.0
          </h1>
        </div>

        <div className="chrono-container">
          <Chrono mode="VERTICAL_ALTERNATING" items={listItems}>
            {mergedList.map(item =>
              item.type === 'course' ? (
                <CourseTimelineCard
                  eachCourseDetails={item.data}
                  key={`c-${item.data.id}`}
                />
              ) : (
                <ProjectTimelineCard
                  eachtProjectDetails={item.data}
                  key={`p-${item.data.id}`}
                />
              ),
            )}
          </Chrono>
        </div>
      </div>
    )
  }
}
export default TimelineView
