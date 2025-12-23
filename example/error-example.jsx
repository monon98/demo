// 混乱演示：JSX 缩进/属性空格、列表无 key、可触发 Prettier 与 ESLint（react）
// 混乱：缩进乱、空格乱、引号乱、props 排版乱、换行乱
import React from 'react'

function App(){
const[name,setName]=   useState("test")
const clickHandler=()=>{alert("hello")}

return(
<div className="app"  style={{margin:10,padding:20}} >
<h1>  React 格式测试  </h1>
<p> name:{name}</p>
<button onClick={clickHandler}  > 点击按钮 </button>
<List data={[1,2,3]}   renderItem={(item)=><div>{item}</div>} />
</div>
)
}

export default  App