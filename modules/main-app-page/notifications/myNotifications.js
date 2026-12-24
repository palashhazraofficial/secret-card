const notifications = require('../../../database/notifications_schema.js');

async function myNotifications(userId) {
    
    try {

        const myNotificationsData = await notifications.find({receiverUserId: userId});
        return myNotificationsData;

    } catch (err) {
        throw err;
    }

}

module.exports = myNotifications;