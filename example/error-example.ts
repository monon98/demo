// 混乱：排版乱、引号混用；语法须合法，否则 Prettier 解析失败，TS 格式化会像「没反应」
interface User{id:number,name:string}
const demoFunction= (name:string,age:number)=>{
if(age>18){return      "成年人"}
 else{return '未成年人'}
 const user:User={id:1,name:name,age:age}
 console.log( user )
}
let  data:number[]=  [1,2,3,4,5]
data.map((item)=>{return item*2})
