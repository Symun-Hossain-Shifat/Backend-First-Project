import React from 'react'

async function UserDetailspage ({params}) {
    const  userId  = await params ;
    const { userDetails } = userId

    console.log(userDetails)

    const res = await fetch(`http://localhost:7000/users/${userDetails}`)
    console.log(res.status)
    const Data = await res.json();
    console.log(Data);
  return (
    <div>UserDetailspage
      
      <h1>{Data.name}</h1> </div>
  )
}

export default UserDetailspage 