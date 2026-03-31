const express = require('express');
const fs = require('fs');
const app1 = express();
let allData= []
let up = null

app1.get("/", (req, res) =>{
   res.render("index1.ejs", {allData, edit:null})
})

app1.get("/newdata",(req, res)=>{
   const  data = req.query
   console.log(data);
   if(up != null){
      allData[up] = data
   } else{
   allData.push(data)
   console.log(allData);
   }

   
   res.redirect("/")
   
})
app1.get("/deletedata/:id", (req, res) =>{
   var del = req.params.id
   console.log(del);
   allData.splice(del, 1)
   res.redirect("/")
   
})
app1.get("/editdata/:id", (req, res)=>{
    up = req.params.id
   const edit = allData[up]
   console.log(edit);
   // res.redirect("/")
   res.render("index1.ejs",{edit, allData})
   
})

app1.listen(3500, ()=>{
console.log("server: 3500");

})