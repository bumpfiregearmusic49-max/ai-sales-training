import React,{useState} from "react"

function App(){

const[start,setStart]=useState(false)

return(

<div>

<h1>AI接客研修</h1>

{!start &&

<button onClick={()=>setStart(true)}>
はじめる
</button>

}

{start &&

<div>
<p>AIお客様：スマホ料金安くなります？</p>

<button>接客終了</button>

</div>

}

</div>

)

}

export default App