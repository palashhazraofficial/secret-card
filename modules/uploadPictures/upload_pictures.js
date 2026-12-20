const cloudinary = require('../../config/cloudinary.js');
require("dotenv").config();

const DEFAULT_AVATAR = {
    url: process.env.DEFAULT_PP_URL,
    publicId: process.env.DEFAULT_PP_PUBLICID
};

async function upload_picture(buffer) {

    if (!buffer) {
        return {
            ...DEFAULT_AVATAR,
            isDefault: true
        };
    }

    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "secretcard/profile-pictures",
                transformation: [
                    {
                        width: 500,
                        height: 500,
                        crop: "fill",
                        gravity: "face"
                    }
                ]
            },
            (error, result) => {

                if (error) {
                    return reject(error);
                }

                resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                    isDefault: false
                });

            }
        );

        stream.end(buffer);

    });

}

module.exports = upload_picture;
