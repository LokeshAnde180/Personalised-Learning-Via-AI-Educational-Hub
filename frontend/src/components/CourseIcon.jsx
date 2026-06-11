import { useState } from 'react'
import { getCourseIcon, getCategoryIcon } from '../utils/courseIcons'

export default function CourseIcon({ course, className = 'thumbnail-icon', imgClassName = 'thumbnail-icon-img' }) {
  const [imgError, setImgError] = useState(false)
  
  if (!course) {
    return (
      <div className={className}>
        {getCategoryIcon('All')}
      </div>
    )
  }
  
  const iconUrl = getCourseIcon(course)
  const fallbackIcon = getCategoryIcon(course?.subject || 'All')
  const courseTitle = course?.courseTitle || course?.title || 'Course icon'
  
  // If we have a URL and image hasn't errored, show image
  if (iconUrl && iconUrl.startsWith('http') && !imgError) {
    return (
      <>
        <img 
          src={iconUrl} 
          alt={courseTitle}
          className={imgClassName}
          onError={() => {
            setImgError(true)
          }}
        />
        <div className={className} style={{ display: 'none' }}>
          {fallbackIcon}
        </div>
      </>
    )
  }
  
  // Fallback to emoji icon
  return (
    <div className={className}>
      {imgError && iconUrl && iconUrl.startsWith('http') ? fallbackIcon : (iconUrl || fallbackIcon)}
    </div>
  )
}
