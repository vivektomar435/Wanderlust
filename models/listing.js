const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title:String,
    description:String,
    image:{
        filename:{
            type:String,
            default:"Best view of everything"
        },
        url:{
        type:String,
        default:"https://media.istockphoto.com/id/535555487/photo/sunset-at-key-west-with-sailing-boat.jpg?s=612x612&w=0&k=20&c=2INxFDG2M02cGinOR_qXuMq2G4Pdupe27pxin_b8I8E=",
        set:(v)=>
            v===""?"https://media.istockphoto.com/id/535555487/photo/sunset-at-key-west-with-sailing-boat.jpg?s=612x612&w=0&k=20&c=2INxFDG2M02cGinOR_qXuMq2G4Pdupe27pxin_b8I8E="
        :v
}
    },         
    price:Number,
    location:String,
    country:String,
    reviews:[
        {
        type:Schema.Types.ObjectId,
        ref:"Review",
    }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },
    geometry:{
        type: {
      type: String, 
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    },
  },
});

listingSchema.post("findOneAndDelete", async(listing)=>{
    if(listing){
               await Review.deleteMany({_id:{$in:listing.reviews}});
    }
});

const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;