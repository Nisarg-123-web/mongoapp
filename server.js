// server.js
const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI; // set on Heroku

let coll;

async function initDB(){
  const client = new MongoClient(mongoUri);
  await client.connect();
  coll = client.db('experiment9_db').collection('products');
}

app.get('/', (req, res) => {
  res.send('Hello from Heroku + MongoDB Atlas app. Try /products');
});

app.get('/products', async (req, res) => {
  const docs = await coll.find({}).limit(100).toArray();
  res.json(docs);
});

initDB().then(() => {
  app.listen(port, () => console.log(`Server started on ${port}`));
}).catch(err => {
  console.error('DB init failed', err);
});
