import './index.css'
import {Chrono} from 'react-chrono'

import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

const TimelineView = props => {
  const {timelineItemsList} = props
  const c = each => {
    if (each.categoryId === 'COURSE') {
      return <CourseTimelineCard data={each} key={each.id} />
    }
    return <ProjectTimelineCard data={each} key={each.id} />
  }
  return (
    <div className="div1">
      <h1 className="h">
        MY JOURNEY OF <br className="br" />
        <span className="span">CCBP 4.0</span>
      </h1>

      <Chrono
        theme={{
          secondary: 'white',
        }}
        items={timelineItemsList}
        mode="VERTICAL_ALTERNATING"
      >
        {timelineItemsList.map(each => c(each))}
      </Chrono>
    </div>
  )
}
export default TimelineView
