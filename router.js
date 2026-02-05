const express =require("express") //express installation 
const { registerController, loginController, createBookingController, getUpcomingBookings, getFinishedBookings, updateBookingController, registerCaretaker, getApprovedCaretakers, updateCaretakerStatus, getCaretakers, getAllUsers, getBookings, deleteUser, deleteBooking} = require("./controller/userController")
const jwtMiddleware = require("./middleware/jwtmiddleware")
const adminMiddleware = require("./middleware/adminMiddleware")
const router = express.Router()

//register
router.post("/register", registerController)

//login
router.post("/login", loginController)

router.post("/bookings", jwtMiddleware, createBookingController); 


router.get("/bookings/upcoming", jwtMiddleware, getUpcomingBookings);
router.get("/bookings/finished", jwtMiddleware, getFinishedBookings);

// GET /bookings → get all bookings 
router.get("/all-bookings", getBookings);

router.put("/bookings/:id", jwtMiddleware, updateBookingController);

router.post("/caretakers/register",registerCaretaker);

router.get("/caretakers/approved", getApprovedCaretakers);

router.put("/caretakers/:id/status", adminMiddleware, updateCaretakerStatus);

router.get("/caretakers", adminMiddleware, getCaretakers);


router.get("/admin/users",jwtMiddleware,adminMiddleware,getAllUsers);
// DELETE /bookings/:id 
router.delete("/delete-bookings/:id", deleteBooking);


// DELETE /admin/users/:id 
router.delete("/delete-users/:id", deleteUser);
module.exports = router;
