import React from 'react'
import { useState } from 'react';

function App() {

  const [title,setTitle]=useState('');
  const [details,setDetail]=useState('');
  const [task,setTask]=useState([]);

  function handleSubmit(e){
    e.preventDefault();
    console.log(title,details);
    console.log("Form submitted");
    const copyTask=[...task];
    copyTask.push({title,details});
    setTask(copyTask)
    console.log(copyTask)
    //useEffect else it show old values
    // console.log(task)
    setDetail('');
    setTitle('');
  }
  function handleDelete(key){
    const copyTask=[...task];
    copyTask.splice(key,1);
    setTask(copyTask)
    console.log(copyTask)
  }
  return (
    <div className='bg-black h-screen text-white lg:flex '>
      <form onSubmit={handleSubmit} action="" className='flex lg:w-1/2 gap-4 flex-col items-start p-10  '>
        {/* <div className='flex w-1/2 items-start flex-col gap-4'> */}
          <h1 className='text-3xl font-bold '>Your notes</h1>
          <input value={title} onChange={(e)=>{
            setTitle(e.target.value)
          }} type="text" placeholder='Enter notes heading' className='w-full font-medium border-2 px-5 py-2 rounded h-20 outline-none'/>
          <textarea value={details} onChange={(e)=>{
            setDetail(e.target.value)}} placeholder='Write details' name="" id=""className='w-full border-2 px-5 py-2 rounded h-32 font-medium outline-none'/>
          <button className=' bg-white text-black px-5 py-2 rounded w-full outline-none font-medium'>Add</button>
        {/* </div> */}
      </form>
      <div className='lg:border-l-2   lg:w-1/2 bg-gray-900 p-10'>
        <h1 className='text-3xl font-bold '>Your notes</h1>
        <div className=' flex flex-wrap gap-5 mt-5 overflow-auto h-full'>
          {/* <div className='h-52 w-40 rounded-2xl bg-white'></div> */}
          {task.map((val,key)=>{
            return<div key={key} className='flex flex-col justify-between h-52 w-52 rounded-2xl bg-[url("https://i.pinimg.com/736x/7b/65/ec/7b65ec9da53fa335cf998a71718fc682.jpg")] bg-cover py-6 px-6 text-black'>
              <div>
                <h3 className="leading-tight font-bold text-2xl">{val.title}</h3>
                <p className="mt-6 leading-tight font-medium text-black-400">{val.details}</p>
              </div>
              <button
              type="button"
              onClick={() => handleDelete(key)}
              className="w-full bg-red-600 py-1 rounded-2xl cursor-pointer active:scale-95 text-xs font-bold text-white"
              >
              Delete
              </button>
            </div>
          })}
        </div>
      </div> 
    </div>
  )
}

export default App