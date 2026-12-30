 import React, { useEffect } from 'react'
import { fetchUser } from './fetchslice'
import { useDispatch, useSelector } from 'react-redux'
function App() {
  const dispatch = useDispatch()
  const {users,loading,error}  = useSelector((state)=>state.fetch)
  useEffect(()=>{
     dispatch(fetchUser())
  },[dispatch])
  return (
    <div>
  {loading && <h2>Loading....</h2>}
  {error && <h2>{error}</h2>}

  {users.map((item)=>(
     <h2>{item.Name}</h2>
  ))}

    </div>
  )
}

export default App