const userprofiles = require('../../../database/userprofiles_schema.js');

async function searchQueries(inputValue, userId) {
    
    try {

        const escapedTerm = inputValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        const userdata = await userprofiles.find({
            userName: { $regex: new RegExp(`^${escapedTerm}`, 'i') }
        });

        let searchedUserProfiles = [];
        userdata.forEach((user) => {
            if (userId !== user.userId) {
                let array = {
                    userName: user.userName,
                    userId: user.userId,
                    PP_SecureURL: user.PP_SecureURL
                }
                searchedUserProfiles.push(array);
            }
        })

        return searchedUserProfiles;

    } catch (err) {
        throw err;
    }

}

module.exports = searchQueries;