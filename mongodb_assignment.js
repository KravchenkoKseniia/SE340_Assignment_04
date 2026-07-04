// Task 1
const { MongoClient } = require('mongodb');
const { books, newBooks } = require('./books');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'bookstore';
const collectionName = 'books';

async function createDatabase() {
    try {
        await client.connect();
        console.log('Connected successfully to the database server');

        const db = client.db(dbName);
        const collection = db.createCollection(collectionName);

        console.log(`Database "${dbName}" and Collection "${collectionName}" are created!`);

    } catch (error) {
        console.error('An error occurred:', error);
    }
}

async function insertData(){
    try {
        console.log('Connected successfully to the database server to insert data');

        const db = client.db(dbName).collection(collectionName);
        await db.deleteMany({})

        const result = await db.insertMany(books)
        console.log(`${result.insertedCount} books inserted`)

    } catch (error) {
        console.error('An error occurred:', error);
    }
}

// Task 2

// Create operation

async function insertBooks(){
    try {
        console.log('Connected successfully to the database server to create new data');

        const db = client.db(dbName).collection(collectionName);

        const result = await db.insertMany(newBooks)
        console.log(`CREATE: ${result.insertedCount} new books inserted`)

    } catch (error) {
        console.error('An error occurred:', error);
    }
}

// Read operation

async function readBooks(){
    try {
        console.log('Connected successfully to the database server to read data');

        const db = client.db(dbName).collection(collectionName);

        console.log('\n - Books in "Programming" category:');
        console.log(await db.find({ category: "Programming" }).toArray());

        console.log('\n - Books published after 2015:');
        console.log(await db.find({ published_year: { $gt: 2015 } }).toArray());

        console.log('\n - Books priced above $40:');
        console.log(await db.find({ price: { $gt: 40 } }).toArray());

        console.log('\n - Books currently in stock:');
        console.log(await db.find({ in_stock: true }).toArray());

        console.log('\n - Books written by George Orwell:');
        console.log(await db.find({ author: "George Orwell" }).toArray());

        console.log('\n - Books with rating greater than 4.5:');
        console.log(await db.find({ rating: { $gt: 4.5 } }).toArray());

    } catch (error) {
        console.error('An error occurred:', error);
    }
}

// Update operation

async function updateBooks(){
    try {
        console.log('Connected successfully to the database server to read data');
        const db = client.db(dbName).collection(collectionName);

        const changePriceUpdate = await db.updateOne(
            { title: "Clean Code" },
            { $set: { price: 39 } }
        );
        console.log(`UPDATE price: matched ${changePriceUpdate.matchedCount}, modified ${changePriceUpdate.modifiedCount}`);

        const availabilityUpdate = await db.updateOne(
            { title: "Go Programming" },
            { $set: { in_stock: true } }
        );
        console.log(`UPDATE stock: matched ${availabilityUpdate.matchedCount}, modified ${availabilityUpdate.modifiedCount}`);

        const increaseRatingUpdate = await db.updateOne(
            { title: "Atomic Habits" },
            { $inc: { rating: 0.1 } }
        );
        console.log(`UPDATE rating: matched ${increaseRatingUpdate.matchedCount}, modified ${increaseRatingUpdate.modifiedCount}`);

    } catch (error) {
        console.error('An error occurred:', error);
    }
}

// Delete operation

async function deleteBooks() {
    try {
        const db = client.db(dbName).collection(collectionName);

        const d1 = await db.deleteOne({ title: "Animal Farm" });
        console.log(`DELETE 1: deleted ${d1.deletedCount}`);

        const d2 = await db.deleteOne({ title: "1776" });
        console.log(`DELETE 2: deleted ${d2.deletedCount}`);
    } catch (error) {
        console.error('An error occurred:', error);
    }
}

// Task 3

async function runAggregations() {
    try {
        const collection = client.db(dbName).collection(collectionName);

        console.log('\n - Average price per category');
        const avgPrice = await collection.aggregate([
            { $group: { _id: "$category", avgPrice: { $avg: "$price" } } },
            { $sort: { avgPrice: -1 } }
        ]).toArray();
        console.table(avgPrice);

        console.log('\n - Number of books per category');
        const countByCategory = await collection.aggregate([
            { $group: { _id: "$category", totalBooks: { $sum: 1 } } },
            { $sort: { totalBooks: -1 } }
        ]).toArray();
        console.table(countByCategory);

        console.log('\n - Average rating per category');
        const avgRating = await collection.aggregate([
            { $group: { _id: "$category", avgRating: { $avg: "$rating" } } },
            { $sort: { avgRating: -1 } }
        ]).toArray();
        console.table(avgRating);

        console.log('\n - Top 5 most expensive books');
        const topExpensive = await collection.aggregate([
            { $sort: { price: -1 } },
            { $limit: 5 },
            { $project: { _id: 0, title: 1, author: 1, price: 1 } }
        ]).toArray();
        console.table(topExpensive);

    } catch (error) {
        console.error('An error occurred:', error);
    }
}

// Task 4

const query = {
    category: "Programming",
    published_year: { $gte: 2020 }
}

// Step 1
async function explainBefore() {
    try {
        const db = client.db(dbName).collection(collectionName);

        console.log('\n - Explain plan before creating index');
        const stats = await db.find(query).explain("executionStats");

        console.log('\n  - Stage: ', stats.queryPlanner.winningPlan.stage
            || stats.queryPlanner.winningPlan.inputStage?.stage);
        console.log('\n  - Documents returned: ', stats.executionStats.nReturned);
        console.log('\n  - Documents examined: ', stats.executionStats.totalDocsExamined);
        console.log('\n  - Keys examined: ', stats.executionStats.totalKeysExamined);
        console.log('\n  - Execution time: ', stats.executionStats.executionTimeMillis);
    } catch (error) {
        console.error('An error occurred:', error);
    }
}

// Step 2
async function createIndex() {
    try {
        const db = client.db(dbName).collection(collectionName);
        const name = await db.createIndex({ category: 1, published_year: 1 });
        console.log(`\nIndex created: ${name}`);
    } catch (error) {
        console.error('An error occurred:', error);
    }
}

// Step 3
async function explainAfter() {
    try {
        const db = client.db(dbName).collection(collectionName);

        console.log('\n - Explain plan before creating index');
        const stats = await db.find(query).explain("executionStats");

        console.log('Stage: ', stats.queryPlanner.winningPlan.stage ||
            stats.queryPlanner.winningPlan.inputStage?.stage);
        console.log('Documents returned: ', stats.executionStats.nReturned);
        console.log('Documents examined: ', stats.executionStats.totalDocsExamined);
        console.log('Keys examined: ', stats.executionStats.totalKeysExamined);
        console.log('Execution time (ms): ', stats.executionStats.executionTimeMillis);
    } catch (error) {
        console.error('An error occurred:', error);
    } finally {
        await client.close();
    }
}

async function optimize() {
    await explainBefore();
    await createIndex();
    await explainAfter();
}

async function main() {
    await createDatabase();
    await insertData();

    await insertBooks();
    await readBooks();
    await updateBooks();
    await deleteBooks();

    await runAggregations();

    await optimize();
}
main();
