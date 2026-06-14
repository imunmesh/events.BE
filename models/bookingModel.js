let { MongoClient, ObjectId } = require("mongodb");
const {addController} = require("../controllers/bookingController");
let url = process.env.MONGO_URL ;        

let addBooking = (obj, res) => {
      
    let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");

    collection.insertOne(obj)
    .then((result) => res.send(result))
    .catch((err) => res.send(err))
    .finally(() => client.close());
}

let getAllbookings = (res) => {
    let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");
    collection.find().toArray()
    .then((result) => res.send(result))
    .catch((err) => res.send(err))
    .finally(() => client.close());

}
let updateBooking = (id, obj, res) => {
    let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");
    collection.updateOne({ _id: new ObjectId(id) }, { $set: obj })
        .then((result) => res.send(result))
        .catch((err) => res.send(err))
        .finally(() => client.close());
}

let deleteBooking = (id, res) => {
    let client = new MongoClient(url);

    let db = client.db("mern");
    let collection = db.collection("events");
    collection.deleteOne({ _id: new ObjectId(id) })
        .then((result) => res.send(result))
        .catch((err) => res.send(err))
        .finally(() => client.close());
}

module.exports = { addBooking, getAllbookings, updateBooking, deleteBooking };
