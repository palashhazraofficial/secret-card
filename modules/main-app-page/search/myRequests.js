const notifications = require('../../../database/notifications_schema.js');
const contacts = require('../../../database/contacts_schema.js');

async function myRequests(userId) {
    
    try {

        const arrayData1 = await notifications.find({senderUserId: userId});
        const arrayData2 = await notifications.find({receiverUserId: userId});
        const arrayData3 = await contacts.find({member1UserId: userId});
        const arrayData4 = await contacts.find({member2UserId: userId});
        
        let myRequestsData = [];
        arrayData1.forEach((data) => {
            myRequestsData.push(data);
        })
        arrayData2.forEach((data) => {
            myRequestsData.push(data);
        })
        arrayData3.forEach((data) => {
            myRequestsData.push(data);
        })
        arrayData4.forEach((data) => {
            myRequestsData.push(data);
        })

        return myRequestsData
        
    } catch (err) {
        throw err;
    }

}

module.exports = myRequests;