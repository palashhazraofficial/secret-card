const userprofiles = require('../../database/userprofiles_schema.js');

async function check_userId_avability(userName, userId) {

    if (userName && userId) {

        try {

            const letters = [
                'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
                '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 
                '_', "-", "."
            ]

            inValidLetters = 0;
            for (let i=0; i < userId.length; i++) {

                let z=0;
                for (let j=0; j < letters.length; j++) {
                    if (userId[i] !== letters[j]) {
                        z++;
                    }
                }
                if (z !== 38) {
                    return {status: false, message: "Special characters (@, #, $, % etc), capital letter (A, B, C, D etc) and white spacing are not allowed!"}
                }

            }

            if (inValidLetters > 0) {
                return {status: false, message: "Special characters (@, #, $, % etc), capital letter (A, B, C, D etc) and white spacing are not allowed!"};
            }

            const isUserIdAvalible = await userprofiles.find({userId});
            if (isUserIdAvalible.length !== 0) {
                return {status: false, message: `${userId} is already taken!`};
            } else {
                return {status: true, message: `${userId} is avalible`};
            }

        } catch (err) {
            throw err;
        }

    } else {
        return {status: false, message: "Your name and user id both are required!"};
    }
    

}

module.exports = check_userId_avability;