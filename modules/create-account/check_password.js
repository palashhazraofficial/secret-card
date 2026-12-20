const argon2 = require('argon2');

async function check_password(userPassword, reEnterPassword) {

    try {

        if (userPassword === reEnterPassword) {
            const userHashedPassword = await argon2.hash(userPassword);
            return {status: true, message: "Password matched!", userHashedPassword};
        } else {
            return {status: false, message: "Password not matched!"};
        }

    } catch (err) {
        throw err;
    }
    
}

module.exports = check_password;