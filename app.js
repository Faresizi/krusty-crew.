const { MongoClient } = require("mongodb");

// Change this if you’re using local MongoDB
const uri = "mongodb://127.0.0.1:27017"; 
const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB!");

    const db = client.db("krusty-crew"); // database
    const recipes = db.collection("recipes");
    const employees = db.collection("employees");

    // Insert some recipes
    await recipes.insertMany([
      { name: "Krabby Patty", price: 3.50, secret: true },
      { name: "Kelp Fries", price: 1.50 },
      { name: "Coral Shake", price: 2.00 }
    ]);

    // Insert some employees
    await employees.insertMany([
      { name: "Spongebob", role: "Fry Cook" },
      { name: "Squidward", role: "Cashier" },
      { name: "Mr. Krabs", role: "Owner" },
      { name: "Valor", role: "Tech Support" }
    ]);

    console.log("🍔 Data inserted into krusty-crew database!");
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
  }
}

main();
