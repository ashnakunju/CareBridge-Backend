// const { json } = require("express");
const bookings = require("../model/bookingModel");
const users = require("../model/userMode");
const jwt = require('jsonwebtoken')


//register
exports.registerController=async(req,res)=>{
    console.log(`inside register controller`);
    // console.log(req.body);
    const {username, password, email} = req.body
    console.log(username, password, email);
    
    // res.status(200).send("Register Request Received")

    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            res.status(404).json(`User Already exists.. Please Logim!!!`)
        }else{
            const newUser = new users({
                username,
                email,
                password,
                role: "user"
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    }catch(error){
        res.status(500).json(error)
    }
    
} 

//login
exports.loginController = async(req,res)=>{
    console.log(`inside login Controller`);
    const {password,email} = req.body
    console.log(email,password);

    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            if(existingUser.password == password){
                const token = jwt.sign({id: existingUser._id,userMail: existingUser.email,role: existingUser.role}, process.env.JWTSecretKey)
                res.status(200).json({existingUser, token})
            }else{
                res.status(401).json(`invalid credentials`)
            }

        }else{
            res.status(404).json(`user not found... please Register!!`)
        }
    }catch(error){
        res.status(500).json(error)
    }
    
    
}
exports.createBookingController = async (req, res) => {
  console.log("Inside create booking controller");

  const { caregiverId, patientName, age, hospitalName, duration, notes } = req.body;

  try {
    const patientId = req.user.id; // ✅ now works

    const newBooking = new bookings({
      caregiverId,
      patientId,
      patientName,
      age,
      hospitalName,
      duration,
      notes,
      status: "confirmed"
    });

    await newBooking.save();
    res.status(200).json({ message: "Booking confirmed!", booking: newBooking });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: "Error creating booking", error: error.message });
  }
};




exports.getUpcomingBookings = async (req, res) => {
  try {
    const caretakerId = req.user.id;

    const bookingsList = await bookings.find({
      caregiverId: caretakerId,
      status: "confirmed"
    }).populate("patientId", "username email");

    res.json(bookingsList);
  } catch (err) {
    res.status(500).json("Failed to load bookings");
  }
};


exports.getFinishedBookings = async (req, res) => {
  try {
    const caretakerId = req.user.id;

    const bookingsList = await bookings.find({
      caregiverId: caretakerId,
      status: "finished"
    }).populate("patientId", "username email");

    res.json(bookingsList);
  } catch (err) {
    res.status(500).json("Failed to load bookings");
  }
};


exports.updateBookingController = async (req, res) => {
  try {
    const { id } = req.params;          // booking ID from URL
    const { status } = req.body;        // new status from request body

    // Find booking and update status
    const updatedBooking = await bookings.findByIdAndUpdate(
      id,
      { status },
      { new: true } // return updated document
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ message: "Booking updated", booking: updatedBooking });
  } catch (err) {
    console.error("Update booking error:", err);
    res.status(500).json({ message: "Failed to update booking", error: err.message });
  }
};


// Get all bookings (Admin) 
exports.getBookings = async (req, res) => { 
  try { const allbookings = await bookings.find(); 
    res.json(allbookings); } catch (err) { 
      res.status(500).json({ error: err.message }); 
    } };

// caretaker 



exports.registerCaretaker = async (req, res) => {
  const { username, email, password, experience, availability } = req.body;

  try {
    const caretaker = new users({
      username,
      email,
      password,
      role: "caretaker",
      status: "pending",
      caretakerDetails: { experience, availability }
    });

    await caretaker.save();
    res.status(201).json({ message: "Caretaker application submitted", caretaker});
  } catch (err) {
    res.status(500).json({ message: "Error registering caretaker", error: err.message });
  }
};


exports.getApprovedCaretakers = async (req, res) => {
  try {
    const caretakers = await users.find({ role: "caretaker", status: "approved" });
    res.json(caretakers);
  } catch (err) {
    res.status(500).json({ message: "Error fetching approved caretakers" });
  }
};


exports.getCaretakers = async (req, res) => { 
  try { 
    const caretakers = await users.find({ role: "caretaker" }); 
    res.json(caretakers); 
  } 
    catch (err) { 
      res.status(500).json({ 
        message: "Error fetching caretakers", error: err.message }); 
      } };



// controllers/adminController.js
exports.updateCaretakerStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // "approved" or "rejected"

  try {
    const caretaker = await users.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!caretaker) return res.status(404).json({ message: "Caretaker not found" });

    res.json({ message: `Caretaker ${status}`, caretaker });
  } catch (err) {
    res.status(500).json({ message: "Error updating caretaker", error: err.message });
  }
};



// Get all users (admin)
exports.getAllUsers = async (req, res) => {
  try {
    const allUsers = await users.find({ role: { $ne: "admin" } });
    res.status(200).json(allUsers);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error });
  }
};
exports.deleteBooking = async (req, res) => {
   try { const { id } = req.params;
    const booking = await bookings.findByIdAndDelete(id);
     if (!booking) {
       return res.status(404).json({ error: "Booking not found" }); }
        res.json({ message: "Booking deleted successfully" });
      } catch (err) { console.error("Error deleting booking:", err);
         res.status(500).json({ error: "Server error while deleting booking" }); } };

exports.deleteUser = async (req, res) => {
   try { const { id } = req.params;
    const user = await users.findByIdAndDelete(id);
     if (!user) { return res.status(404).json({ error: "User not found" }); }
      res.json({ message: "User deleted successfully" }); 
    } catch (err) { console.error("Error deleting user:", err);
       res.status(500).json({ error: "Server error while deleting user" }); } };