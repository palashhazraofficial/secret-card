const userprofiles = require('../../../database/userprofiles_schema.js');
const delete_pictures = require('../../cloudinary/delete_pictures.js');
const fetchUserData = require('../fetchUserData.js');
require("dotenv").config()

async function updateProfilePicture(userId, url, publicId) {
    
    try {

        const userdata = await fetchUserData(userId);

        const oldPublicId = userdata.PP_PublicId;
        const oldSecureURL = userdata.PP_SecureURL;
        const defaultPublicId = process.env.DEFAULT_PP_PUBLICID;
        const defaultSecureURL = process.env.DEFAULT_PP_URL;

        await userprofiles.findOneAndUpdate(
            {
                userId
            },
            {
                $set: {PP_SecureURL: url, PP_PublicId: publicId}
            },
            {
                returnDocument: 'after',
                runValidators: true
            }
        )

        if (oldPublicId !== defaultPublicId && oldSecureURL !== defaultSecureURL) {
            await delete_pictures(oldPublicId);
        }

    } catch (err) {
        throw err;
    }

}

module.exports = updateProfilePicture;