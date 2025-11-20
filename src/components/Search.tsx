import { useState } from "react";


interface Srachprop{
    onSearch : ( term : string)=> void;
}



export function Search({onSearch}: Srachprop){

    const [text, setText] = useState("");
    const handleChange = ( e: React.ChangeEvent<HTMLInputElement>)=>{
        const value = e.target.value;
        setText(value);
        onSearch(value);
    }


    return (
        <div>
            <input type="text" placeholder="search movies"
            value={text} name={text} onChange={handleChange} style={{
        padding: "10px",
        width: "300px",
        marginBottom: "20px",
        borderRadius: "5px",
        border: "1px solid #ccc",
      }}/>

        </div>
    )

}