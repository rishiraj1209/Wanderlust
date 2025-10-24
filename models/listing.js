const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const defaultImageObject = {
    filename: "defaultImage",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60"
};


const listingSchema = new Schema({
    title:{
        type:String,
        required: true,
    },
    description: String,
    image: {
        filename: String,
        url:{
            type:String,
            default: defaultImageObject.url,
            // A setter function to ensure a default URL is always saved if the input is empty or null
            set: (v) => (v === "" || v === null ? defaultImageObject.url : v),
        }
    },
    price: Number,
    location: String,
    country: String,
    category: { type: String, required: true },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    }
});

listingSchema.post("findOneAndDelete",async(listing) =>{
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }   
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;

