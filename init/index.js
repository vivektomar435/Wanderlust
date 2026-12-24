const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(mongo_url);
}
main().then(()=>{
    console.log("connected to db");
})
.catch((err)=>{
   console.log(err);
});

const initDB = async()=>{
    await Listing.deleteMany({});
   initData.data = initData.data.map((obj)=>({...obj,owner:"6b26d05e83187007e980427e"}));
    await Listing.insertMany(initData.data);
    console.log("data was intilazied");
}

initDB();