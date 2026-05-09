import { WithForm } from "../components/Postuser"
import Userpagetable from "../components/Userpagetable"
import { createuser, deleteuser } from "../lib/action"
import { userData } from "../lib/data"




 async function Userpage () {
  
 const users = await userData()
 
  
  return (
    <div className="p-10 space-y-6">
      <div className="flex justify-between">
        <h1>All User Info : </h1>
        <WithForm createuser ={createuser}></WithForm>

      </div>
        

        <Userpagetable users = {users} deleteuser = {deleteuser}></Userpagetable>
       
    </div>
  )
}

export default Userpage 