const express = require('express')
const mongoose=require('mongoose')
const app = express()
const port = 3000

//connect to mongodb
const mongodbURL = 'mongodb+srv://sekhardash733:4qxxYkYWfkly5Tgn@cluster0.zutoyy2.mongodb.net'
mongoose.connect(mongodbURL)
const db=mongoose.connection;
db.on('error',console.error.bind(console,'connection error:'));
db.once('open',function(){
    console.log("we are connected to mongodb")
    });

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})