import React from 'react'
import { useState } from 'react'

function To_do() {
    const[task,setTask]=useState('')
    const[tasks,setTasks]=useState([])
  return (
    <>
    <div className='row' style={{textAlign:"center"}}>
        <div className='col-lg-9'>
            <label>Task Name</label>
            <input type="text" placeholder='Enter task'/>
                 </div>
     
    </div>
    </>
  )
}

export default to_do
