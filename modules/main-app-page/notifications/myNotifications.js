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

async function isThereAnyNotifications(userId) {

    try {

        const posibility1 = await notifications.find({senderUserId: userId});
        const posibility2 = await notifications.find({receiverUserId: userId});

        if (posibility1.length !== 0 || posibility2.length !== 0) {
            const NoOfNotifications = (posibility1.length + posibility2.length);
            return {isThereAnyNotificationsForMe: true, NoOfNotifications};
        } else {
            return {isThereAnyNotificationsForMe: false, NoOfNotifications: 0};
        }

    } catch (err) {
        throw err;
    }

}

module.exports = {myRequestNotifications,  myRequestConfermationNotifications, isThereAnyNotifications};