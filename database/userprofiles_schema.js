const mongoose = require('mongoose');

const userprofiles_schema = new mongoose.Schema ({
    userName: {type: String, required: true},
    userId: {type: String, required: true},
    userPassword: {type: String, required: true},
    PP_SecureURL: {type: String, required: true},
    PP_PublicId: {type: String, required: true}
});

module.exports = mongoose.model("userprofiles", userprofiles_schema);