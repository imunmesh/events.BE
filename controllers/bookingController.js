let bookingModel = require("../models/bookingModel");

let addController = (req, res) => {
    bookingModel.addBooking(req.body, res);
}
let getAllbookings = (req, res) => {
    bookingModel.getAllbookings(res);
}
let updateBooking = (req, res) => {
    bookingModel.updateBooking(req.params.id, req.body, res);
}
let deleteBooking = (req, res) => {
    bookingModel.deleteBooking(req.params.id, res);
}

module.exports = { addController, getAllbookings, updateBooking , deleteBooking};
