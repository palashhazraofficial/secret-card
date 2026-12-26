const notifications = require('../../../database/notifications_schema.js');

async function myRequestNotifications(userId) {
    
    try {

        const myRequestNotificationsData = await notifications.find({receiverUserId: userId, requestStatus: "Requested"});
        return myRequestNotificationsData;

    } catch (err) {
        throw err;
    }

}

async function myRequestConfermationNotifications(userId) {
    
    try {

        const myRequestConfermationNotificationsData = await notifications.find({senderUserId: userId, requestStatus: "Accepted"});
        return myRequestConfermationNotificationsData;

    } catch (err) {
        throw err;
    }

}

module.exports = {myRequestNotifications,  myRequestConfermationNotifications};