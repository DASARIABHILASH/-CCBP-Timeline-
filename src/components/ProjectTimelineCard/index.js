// Write your code here
import './index.css'
import {AiFillCalendar} from 'react-icons/ai'

const ProjectTimelineCard = props => {
  const {data} = props

  console.log(data)
  const {projectTitle, description, imageUrl, duration, projectUrl} = data
  return (
    <div>
      <img src={imageUrl} alt="project" className="logo1" />
      <div className="div2">
        <h1 className="h1">{projectTitle} </h1>
        <div className="div3">
          <AiFillCalendar />
          <p className="p3">{duration}</p>
        </div>
      </div>
      <p className="p2">{description}</p>
      <a className="b" href={projectUrl}>
        Visit
      </a>
    </div>
  )
}
export default ProjectTimelineCard
