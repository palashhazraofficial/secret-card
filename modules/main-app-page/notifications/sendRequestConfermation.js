const notifications = require('../../../database/notifications_schema.js');

async function sendRequestConfermation(userId, accountToRequest, typeOfRequest) {
    
    try {

        if (typeOfRequest === "accepted") {

            await notifications.findOneAndUpdate(
                {
                    senderUserId: accountToRequest,
                    receiverUserId: userId,
                    requestStatus: "Requested"
                }, 
                { 
                    $set: { requestStatus: "Accepted" } 
                },
                { 
                    returnDocument: 'after', 
                    runValidators: true      
                }
            );

        } else if (typeOfRequest === "rejected") {

            await notifications.findOneAndDelete({
                senderUserId: accountToRequest,
                receiverUserId: userId,
                requestStatus: "Requested"
            })

        }


    } catch (err) {
        throw err;
    }

}

module.exports = sendRequestConfermation;