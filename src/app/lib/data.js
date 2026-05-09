export async function userData () {
    const res = await fetch('http://localhost:7000/users' , {
            cache : "no-store"
        });
        const Data = await res.json();
        const finalData = Array.isArray(Data) ? Data : [Data] 
        console.log(typeof(finalData)) 

        return finalData ;
}