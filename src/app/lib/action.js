import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const deleteuser = async(userId) => {
    'use server'
 const res = await fetch(`http://localhost:7000/users/${userId}`,{
    method : 'DELETE' ,

 })
 const data = await res.json();
 console.log(data)
 if(data.deletedCount > 0 ){
    revalidatePath('/users')
 }
 return data ;
}

export const createuser = async (formData) => {
    'use server'
    const newuser = Object.fromEntries(formData.entries())
  
    const res = await fetch('http://localhost:7000/users' , {
        method : 'POST',
        headers : {
            'content-type' : 'application/json'
        },
        body : JSON.stringify(newuser)
    })
    const data = await res.json();
    console.log(data)
    if(data?.insertedId){
        revalidatePath('/users')
        redirect('/user')
    }
      return data

}