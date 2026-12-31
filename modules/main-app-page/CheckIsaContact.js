const contacts = require('../../database/contacts_schema.js');

async function CheckIsaContact(userId1, userId2) {
    
    try {

        const posibility1 = await contacts.findOne({
            member1UserId: userId1,
            member2UserId: userId2
        })

        const posibility2 = await contacts.findOne({
            member1UserId: userId2,
            member2UserId: userId1
        })

        if (posibility1 || posibility2) {
            return true;
        } else {
            return false;
        }

    } catch (err) {
        throw err;
    }

}

module.exports = CheckIsaContact;