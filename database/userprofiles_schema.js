const mongoose = require('mongoose');

const userprofiles_schema = new mongoose.Schema ({
    userName: {type: String, required: true},
    userId: {type: String, required: true},
    userPassword: {iv: String, authTag: String, encryptedData: String},
    userProfilePictureName: {type: String},
});

module.exports = mongoose.model("userprofiles", userprofiles_schema);