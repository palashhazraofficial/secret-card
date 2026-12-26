const notifications = require('../../../database/notifications_schema.js');

async function myRequests(userId) {
    
    try {

        const myRequestsData = await notifications.find({senderUserId: userId});
        return myRequestsData;
        
    } catch (err) {
        throw err;
    }

}

module.exports = myRequests;