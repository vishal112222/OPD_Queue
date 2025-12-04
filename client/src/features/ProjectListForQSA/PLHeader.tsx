import React from 'react'
import style from './styles/PLHeader.module.css'

const PLHeader: React.FC = () => {
  return (
    <div className={style.PLHeader}>
      <div>
        <h1 className={style.PLHeading}>My Projects</h1>
        <p className={style.PLDesc}>Overview of new and ongoing audit projects</p>
      </div>
     
    </div>
  )
}

export default PLHeader