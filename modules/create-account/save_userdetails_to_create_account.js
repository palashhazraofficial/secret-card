const userprofiles = require('../../database/userprofiles_schema.js');

async function save_userdetails_to_create_account(userName, userId, hashedUserPassword, url, publicId) {

    try {

        const newUser = new userprofiles({
            userName,
            userId,
            userPassword: hashedUserPassword,
            PP_SecureURL: url,
            PP_PublicId: publicId
        });
        await newUser.save();

    } catch (err) {
        throw err;
    }
}

module.exports = save_userdetails_to_create_account;