const notifications = require('../../../database/notifications_schema.js');
const userprofiles = require('../../../database/userprofiles_schema.js');

async function sendRequest(userId, accountToRequest, typeOfRequest) {
    
    try {

        if (typeOfRequest === "requested") {

            const senderData = await userprofiles.findOne({userId});
            const senderName = senderData.userName;
            const senderUserId = senderData.userId;
            const senderProfilePicture = senderData.PP_SecureURL;

            const receiverData = await userprofiles.findOne({userId: accountToRequest});
            const receiverName = receiverData.userId;
            const receiverProfilePicture = receiverData.PP_SecureURL;

            await notifications.findOneAndDelete(
                {
                    senderUserId,
                    receiverUserId: accountToRequest,
                    requestStatus: "Requested"
                }
            )

            const newNotification = new notifications({
                senderName,
                senderUserId,
                senderProfilePicture,
                receiverName,
                receiverUserId: accountToRequest,
                receiverProfilePicture,
                requestStatus: "Requested"
            })

            await newNotification.save();

        }

        if (typeOfRequest === "cancleRequest") {

            await notifications.findOneAndDelete(
                {
                    senderUserId: userId,
                    receiverUserId: accountToRequest,
                    requestStatus: "Requested"
                }
            )

        }


    } catch (err) {
        throw err;
    }

}

module.exports = sendRequest;