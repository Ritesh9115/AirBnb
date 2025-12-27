const mongoose = require("mongoose");
const initdata = require("./data.js");
const listing = require("../models/listing.js");

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/Discover_World")
}
main().then(() => {
    console.log("Connected to db");
}).catch((err) => {
    console.log(err); 
})

const initdb = async ()=> {
    await listing.deleteMany({});
    initdata.data = initdata.data.map((obj)=>({
        ...obj,owner: "68c52c0291c00132d448fb46"
    }));
    await listing.insertMany(initdata.data);
    console.log("Data inserted");
}
initdb();