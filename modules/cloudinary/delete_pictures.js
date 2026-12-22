const cloudinary = require('../../config/cloudinary.js');

async function delete_pictures(publicId) {
    
    try {
        await cloudinary.uploader.destroy(publicId);
    } catch (err) {
        throw err;
    }

}

module.exports = delete_pictures;