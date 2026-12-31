const userprofiles = require('../../database/userprofiles_schema.js');

async function showProfilePicture(userId) {
    
    try {

        const userdata = await userprofiles.findOne({userId});
        const ProfilePictureURL = userdata.PP_SecureURL;
        return ProfilePictureURL;

    } catch (err) {
        throw err;
    }

}

module.exports = showProfilePicture;