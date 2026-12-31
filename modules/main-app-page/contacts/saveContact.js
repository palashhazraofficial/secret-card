const contacts = require('../../../database/contacts_schema.js');

async function saveContact(userName1, userName2, userId1, userId2, userId1Picture, userId2Picture) {
    
    try {

        const newContact = new contacts({
            member1Name: userName1,
            member1UserId: userId1,
            member1ProfilePicture: userId1Picture,
            member2Name: userName2,
            member2UserId: userId2,
            member2ProfilePicture: userId2Picture,
            NoOfSendCards: 0
        })
        await newContact.save();

    } catch (err) {
        throw err;
    }

}

module.exports = saveContact;