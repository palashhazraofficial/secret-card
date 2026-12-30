const notifications = require('../../../database/notifications_schema.js');
const userprofiles = require('../../../database/userprofiles_schema.js');
const saveContact = require('../contacts/saveContact.js');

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

            const member1data = await userprofiles.find({userId});
            const member1Name = member1data[0].userName;
            const member1UserId = member1data[0].userId;
            const member1ProfilePicture = member1data[0].PP_SecureURL;
            
            const member2data = await userprofiles.find({userId: accountToRequest});
            const member2Name = member2data[0].userName;
            const member2UserId = member2data[0].userId;
            const member2ProfilePicture = member2data[0].PP_SecureURL;

            await saveContact(member1Name, member2Name, member1UserId, member2UserId, member1ProfilePicture, member2ProfilePicture);

        } else if (typeOfRequest === "rejected") {

            await notifications.findOneAndDelete({
                senderUserId: accountToRequest,
                receiverUserId: userId,
                requestStatus: "Requested"
            })

        } else if (typeOfRequest === "confermContact") {

            await notifications.findOneAndDelete({
                senderUserId: userId,
                receiverUserId: accountToRequest,
                requestStatus: "Accepted"
            })

        }


    } catch (err) {
        throw err;
    }

}

module.exports = sendRequestConfermation;