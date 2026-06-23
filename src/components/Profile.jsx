import React,{useContext} from 'react'
import UserContext from '../context/userContext'
import UserContextProvider from '../context/USerContestProvider'

const Profile = () => {
  
   
   const {user} = useContext(UserContext)
   if(!user) return <div>Please login First</div>
   return <div>Welcome {user.email}</div>
    
  
  
}

export default Profile