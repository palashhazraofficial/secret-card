const userprofiles = require('../../database/userprofiles_schema.js');

async function fetch_userprofiles_data() {

    try {

        const userData = await userprofiles.find();

        let userId = [];
        userData.forEach(user => {
            let array = {userId: user.userId};
            userId.push(array);
        })

        return userId;

    } catch (err) {
        throw err;
    }

}

module.exports = fetch_userprofiles_data;

