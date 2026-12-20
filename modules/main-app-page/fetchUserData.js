const userprofiles = require('../../database/userprofiles_schema.js');

async function fetchUserData(userId) {
    
    try {
        const userdata = await userprofiles.findOne({userId});
        return userdata;
    } catch (err) {
        throw err;
    }

}

module.exports = fetchUserData;