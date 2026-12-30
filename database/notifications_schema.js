const mongoose = require('mongoose');

const notifications_schema = new mongoose.Schema ({
    senderName: {type: String, required: true},
    senderUserId: {type: String, required: true},
    senderProfilePicture: {type: String, required: true},
    receiverName: {type: String, required: true},
    receiverUserId: {type: String, required: true},
    receiverProfilePicture: {type: String, required: true},
    requestStatus: {type: String, required: true},
});

module.exports = mongoose.model("notifications", notifications_schema);