const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function main() {
  await client.connect();

  console.log("Connected successfully!");

  const db = client.db("ecommerceDB");

  const products = db.collection("products");

  const result = await products.insertOne({
    name: "Laptop",
    category: "Electronics",
    price: 1200
  });

  console.log("Inserted:", result);

  client.close();
}

main();