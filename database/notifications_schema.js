const mongoose = require('mongoose');

const notifications_schema = new mongoose.Schema ({
    sender: {type: String, required: true},
    receiver: {type: String, required: true},
    senderProfilePicture: {type: String, required: true},
    requestStatus: {type: String, required: true},
});

module.exports = mongoose.model("notifications", notifications_schema);