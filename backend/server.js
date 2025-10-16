import express from 'express';
 import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
const app = express()
const port = 3000

  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled


   
app.use(cors())

app.use(bodyParser.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.post('/', (req, res) => {
console.log(req.body);
  res.send('Hello World!')
})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
