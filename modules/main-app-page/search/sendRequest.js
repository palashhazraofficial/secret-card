const notifications = require('../../../database/notifications_schema.js');
const userprofiles = require('../../../database/userprofiles_schema.js');

async function sendRequest(userId, accountToRequest, typeOfRequest) {
    
    try {

        if (typeOfRequest === "requested") {

            const senderData = await userprofiles.findOne({userId});
            const senderName = senderData.userName;
            const senderUserId = senderData.userId;
            const senderProfilePicture = senderData.PP_SecureURL;

            const newNotification = new notifications({
                senderName,
                senderUserId,
                senderProfilePicture,
                receiverUserId: accountToRequest,
                requestStatus: "Pending"
            })

            await newNotification.save();

        }

        if (typeOfRequest === "cancleRequest") {

            await notifications.findOneAndDelete(
                {
                    senderUserId: userId,
                    receiverUserId: accountToRequest,
                    requestStatus: "Pending"
                }
            )

        }


    } catch (err) {
        throw err;
    }

}

module.exports = sendRequest;