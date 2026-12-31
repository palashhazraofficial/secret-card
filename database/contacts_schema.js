const mongoose = require('mongoose');

const contacts_schema = new mongoose.Schema ({
    member1Name: {type: String, required: true},
    member1UserId: {type: String, required: true},
    member1ProfilePicture: {type: String, required: true},
    member2Name: {type: String, required: true},
    member2UserId: {type: String, required: true},
    member2ProfilePicture: {type: String, required: true},
    NoOfSendCards: {type: Number, required: true}
});

module.exports = mongoose.model("contacts", contacts_schema);