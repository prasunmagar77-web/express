const express = require('express');

const app = express()

app.use((req,res)=>{
    console.log('middleware');
    next();
})


app.get('/',(req,res)=> {
     res.send("hello")
})

app.listen(3000)