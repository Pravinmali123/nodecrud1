
const express = require('express');
const fs = require('fs');
const app = express();
let list = [];
let edit = null

let readFile = fs.readFileSync('data.json' , 'utf-8')

if(readFile != '')
{
   list = JSON.parse(readFile)
}
app.get("/", (req,res) => {
    // res.send("hello");
   //  const st = "This from page";
    res.render("index.ejs", { list, editid:null});
});

app.get("/Contact.ejs", (req,res) => {
    res.render("Contact.ejs");
});
app.get("/getData", (req, res)=>{
    const data = req.query;
    console.log(data);
    //  console.log(list);
    if(edit != null){
      list[edit] = data
    }else{
      list.push(data);    
    }
    fs.writeFileSync("data.json", JSON.stringify(list))
    res.redirect("/")
   
});
app.get('/deleteData/:deleteId' , (req , res) => {
    const id = req.params.deleteId
    list.splice(id , 1)
    fs.writeFileSync('data.json', JSON.stringify(list))

    res.redirect('/')
})
app.get("/updatedata/:id", (req, res) => {
   edit = req.params.id;
   const editid = list[edit]
      console.log(editid);
      // res.redirect("/")
      res.render("index.ejs", {editid, list})
      
}); 





app.listen(3300, () =>{
    console.log("Server 3300");
});