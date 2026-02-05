const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({
    caregiverId: { 
        type:String,
        required: true
    },
    patientId: { 
        type: String,
        required: true 
    },
    patientName: { 
        type: String, 
        required: true 
    },
    age: { 
        type: Number, 
        required: true 
    },
    hospitalName: { 
        type: String 
    },
    duration: { 
        type: String, 
        required: true 
    },
    notes: { 
        type: String 
    },
    date: { 
        type: Date, 
        default: Date.now 
    },
    status: {
    type: String,
    enum: ["confirmed", "finished"], // allowed values
    default: "confirmed"
  }

})
const bookings = mongoose.model("bookings",bookingSchema)
module.exports = bookings