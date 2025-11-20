import { useEffect, useState } from "react";

export function FetchData<T>(url:string){
    const [data, setData] = useState<T | null>(null);
    const [load, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


useEffect(()=>{
    async function MoviesFtechData(){
       try{
         const response = await fetch(url);
         if(!response.ok) throw new Error("network issues");
        const data = await response.json();
       setData(data);
       }
       catch(err:any){
        setError(err.message)
       }finally{
        setLoading(false);
       }

    }
    MoviesFtechData();
}, [url]);
return {data, load, error};
}

