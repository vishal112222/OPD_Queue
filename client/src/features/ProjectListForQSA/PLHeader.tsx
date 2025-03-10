import React from 'react'
import SearchBar from '../../common/ui/SearchBar'
import style from './styles/PLHeader.module.css'

const PLHeader : React.FC = () =>{
  return (
    <div className={style.PLHeader}>
    <div>
    <h1 className={style.PLHeading}>My Projects</h1>
    <p className={style.PLDesc}>Overview of new and ongoing audit projects</p>
    </div>
    <div className={style.PLSearch}> 
        <SearchBar value='search' onChange={()=> {}} />
    </div>
    </div>
  )
}

export default PLHeader