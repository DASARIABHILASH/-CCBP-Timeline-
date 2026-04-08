// Write your code here
import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = props => {
  const {data} = props
  const {id, courseTitle, duration, description, categoryId, tagsList} = data
  return (
    <div>
      <div className="div2">
        <h1 className="h1">{courseTitle} </h1>
        <div className="div3">
          <AiFillClockCircle />
          <p className="p3">{duration}</p>
        </div>
      </div>
      <p className="p2">{description}</p>

      <div className="div4">
        {tagsList.map(each => (
          <p className="btn">{each.name}</p>
        ))}
      </div>
    </div>
  )
}
export default CourseTimelineCard
