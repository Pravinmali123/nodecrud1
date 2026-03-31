const express = require("express")
const fs = require('fs')
const app2 = express()

app2.get("/", (req, res) =>{
   res.render("/index2.ejs")
})

app2.listen(3600, () =>{
   console.log("server: 3600")
})