const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Allow Cross-Origin Requests from the frontend
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173' // frontend URL
}));

// Middleware to parse JSON bodies in requests
app.use(express.json());

// Simple route to test server
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// MongoDB configuration and connection
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://MernBookStore:f2qY2gh0Df9Kiwct@johnnie.u5mms9a.mongodb.net/?retryWrites=true&w=majority&appName=Johnnie";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect(); // Connect to MongoDB
    const bookCollections = client.db("BookInventory").collection("Books"); // Access the Books collection

    // Confirm successful connection with a ping
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    // Route to insert a new book into the database
    app.post("/upload-book", async (req, res) => {
      try {
        const data = req.body;
        const result = await bookCollections.insertOne(data);
        res.status(201).send(result);
      } catch (error) {
        res.status(500).send({ error: 'Error inserting book data' });
      }
    });

    // Route to get all books from the database
    app.get("/all-books", async (req, res) => {
      try {
        let query = {};
        if (req.query.category) {
          query = { category: req.query.category }; // Filter by category if provided
        }
        const results = await bookCollections.find(query).toArray();
        res.send(results);
      } catch (error) {
        res.status(500).send({ error: 'Error fetching books data' });
      }
    });

    // Route to get a single book by ID
    app.get("/books/:id", async (req, res) => {
      try {
        const { id } = req.params;
        if (!ObjectId.isValid(id)) {
          return res.status(400).send({ error: 'Invalid book ID' });
        }
        const filter = { _id: new ObjectId(id) };
        const result = await bookCollections.findOne(filter);
        if (!result) {
          return res.status(404).send({ error: 'Book not found' });
        }
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: 'Error fetching book data' });
      }
    });

    // Route to update a book by ID
    app.patch("/books/:id", async (req, res) => {
      try {
        const { id } = req.params;
        const updateBookData = req.body;

        if (!ObjectId.isValid(id)) {
          return res.status(400).send({ error: 'Invalid book ID' });
        }

        const filter = { _id: new ObjectId(id) };
        const updateDoc = {
          $set: {
            ...updateBookData
          }
        };
        const options = { upsert: true };

        const result = await bookCollections.updateOne(filter, updateDoc, options);

        if (result.matchedCount === 0) {
          return res.status(404).send({ error: 'Book not found' });
        }
        res.send(result);
      } catch (error) {
        res.status(500).send({ error: 'Error updating book data' });
      }
    });

    // Route to delete a book by ID
    app.delete("/books/:id", async (req, res) => {
      try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
          return res.status(400).send({ error: 'Invalid book ID' });
        }

        const filter = { _id: new ObjectId(id) };
        const results = await bookCollections.deleteOne(filter);
        if (results.deletedCount === 0) {
          return res.status(404).send({ error: 'Book not found' });
        }
        res.send(results);
      } catch (error) {
        res.status(500).send({ error: 'Error deleting book' });
      }
    });

  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
}
run().catch(console.dir);

// Start the server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
