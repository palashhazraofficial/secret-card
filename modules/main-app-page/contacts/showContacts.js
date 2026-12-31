const contacts = require('../../../database/contacts_schema.js');

async function showContacts(userId) {
    
    try {

        let myContacts = [];
        const arrayData1 = await contacts.find({member1UserId: userId});
        const arrayData2 = await contacts.find({member2UserId: userId});

        if (arrayData1.length !== 0) {
            arrayData1.forEach((data) => {
                let arr = {
                    contactName: data.member2Name,
                    contactUserId: data.member2UserId,
                    contactProfilePicture: data.member2ProfilePicture,
                    NoOfSendCards: data.NoOfSendCards
                }
                myContacts.push(arr);
            })
        }

        if (arrayData2.length !== 0) {
            arrayData2.forEach((data) => {
                let arr = {
                    contactName: data.member1Name,
                    contactUserId: data.member1UserId,
                    contactProfilePicture: data.member1ProfilePicture,
                    NoOfSendCards: data.NoOfSendCards
                }
                myContacts.push(arr);
            })
        }

        return myContacts;

    } catch (err) {
        throw err;
    }

}

module.exports = showContacts;