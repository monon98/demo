<template>
  <div  class = "box" >
<h1> {{ msg  }}</h1>
  <p> 格式混乱演示 </p>
</div>
</template>

<script>
export default{
data(){return{msg:"hello world"}},
methods:{test(){console.log(123)}}
}
</script>

<style>
.box{margin:0 auto ; width:200px }
h1{color:red}
</style>