// 混乱演示：TSX 排版、内联类型、effect 依赖等（Prettier / ESLint / react-hooks）
import React,{useState}from'react'

interface Props{id:number,text:string}

const TestComponent:React.FC<Props> = ({id,text})=>{
return(<div className="item"  id={id} >
<span> {text}</span>
</div>)
}

export default function App(){
const[list,setList]=useState<number[]>([1,2,3,4])

return(
<div  style={{display:"flex",flexDirection:"column"}} >
{list.map((item,index)=>{
return <TestComponent key={index} id={item}   text={`项${item}`} />
})}
</div>
)
}
