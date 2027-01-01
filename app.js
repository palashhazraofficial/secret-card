const express = require('express');
const path = require('path');
const multer = require('multer');
const bodyParser = require('body-parser')
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const MongoDBStore = require('connect-mongodb-session')(session);
require("dotenv").config()

// Create Account / Homes
const check_password = require('./modules/create-account/check_password.js');
const fetch_userprofiles_data = require('./modules/create-account/fetch_userprofiles_data.js');
const check_userId_avability = require('./modules/create-account/check_userId_avability.js');
const upload_pictures = require('./modules/cloudinary/upload_pictures.js');
const save_userdetails_to_create_account = require('./modules/create-account/save_userdetails_to_create_account.js');

// Main-app-page
const fetchUserData = require('./modules/main-app-page/fetchUserData.js');
const CheckIsaContact = require('./modules/main-app-page/CheckIsaContact.js');

// Profile
const updateProfilePicture = require('./modules/main-app-page/profile/updateProfilePicture.js');

// Search
const searchQueries = require('./modules/main-app-page/search/searchQueries.js');
const sendRequest = require('./modules/main-app-page/search/sendRequest.js');
const myRequests = require('./modules/main-app-page/search/myRequests.js');

// Notifications
const {myRequestNotifications,  myRequestConfermationNotifications, isThereAnyNotifications} = require('./modules/main-app-page/notifications/myNotifications.js');
const sendRequestConfermation = require('./modules/main-app-page/notifications/sendRequestConfermation.js');

// Contacts
const showContacts = require('./modules/main-app-page/contacts/showContacts.js');

// Show Profile Picture
const showProfilePicture = require('./modules/main-app-page/showProfilePicture.js');

const app = express();

app.set('trust proxy', 1);
app.set('view engine', 'ejs');
app.set('views', 'views');

const MONGODB_URL = process.env.MONGODB_URL;
const SECRET_SESSION_KEY = process.env.SECRET_SESSION_KEY;
const SESSION_EXPIRY_TIME = Number(process.env.SESSION_EXPIRY_TIME);

const store = new MongoDBStore({
    uri: MONGODB_URL,
    collection: 'sessions',
    expires: SESSION_EXPIRY_TIME,
});

app.use(session({
    secret: SECRET_SESSION_KEY,
    resave: false,
    saveUninitialized: true,
    store: store,
    cookie: {
        maxAge: SESSION_EXPIRY_TIME,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',  // change to true while publish
        sameSite: 'lax'
    }
}));

app.use(flash());
app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    next();
})

const storage = multer.memoryStorage();
const limits = {fileSize: 5 * 1024 * 1024 };
const fileFilter = (req, file, cb) => {
    if (["image/jpeg", "image/png", "image/jpg"].includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(null, false);
    }
};

const multerOptions = {
    storage,
    limits,
    fileFilter
};

app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({extended: true}));
app.use(multer(multerOptions).single('photo'));

// ---------------------------------- Profile --------------------------------------------------

app.get('/profile', async (req, res) => {

    try {

        if (req.session.isLoggedIn) {
            const userId = req.session.userId;
            const userdata = await fetchUserData(userId);
            const {isThereAnyNotificationsForMe, NoOfNotifications} = await isThereAnyNotifications(userId);
            return res.render('main-app-page/profile/profile', {userdata, isThereAnyNotificationsForMe, NoOfNotifications, activePage: "Profile"});
        } else {
            return res.redirect('/');
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
        req.flash('error_msg', "Internal server error");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
        })
    }

})

app.post('/profile/editpic/:userId', async (req, res) => {

    try {

        if (req.session.isLoggedIn && req.session.userId === req.params.userId) {

            let url;
            let publicId;
            if (!req.file?.buffer) {
                const upload_picture_results = await upload_pictures();
                url = upload_picture_results.url;
                publicId = upload_picture_results.publicId;
            } else {
                const upload_picture_results = await upload_pictures(req.file.buffer);
                url = upload_picture_results.url;
                publicId = upload_picture_results.publicId;
            }
            const userId = req.session.userId;
            await updateProfilePicture(userId, url, publicId);

            req.flash('success_msg', "Profile Picture Updated!");
            req.session.save((err) => {
                if (err) {
                    console.log("Error occurred while saving session: ", err);
                }
                return res.redirect('/profile');
            })

        
        } else {
            return res.redirect('/profile');
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
        req.flash('error_msg', "Internal server error");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
            return res.redirect('/profile');
        })
    }

})

app.get('/profile/editpic/:userId', async (req, res) => {

    try {

        if (req.session.isLoggedIn && req.session.userId === req.params.userId) {
            const userId = req.session.userId;
            const userdata = await fetchUserData(userId)
            return res.render('main-app-page/profile/editProfilePic', {userdata});
        } else {
            return res.redirect('/profile');
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
        req.flash('error_msg', "Internal server error");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
            return res.redirect('/profile');
        })
    }
    
})

// ---------------------------------- Search --------------------------------------------------

app.get('/search', async (req, res) => {

    try {

        if (req.session.isLoggedIn) {
            const userId = req.session.userId;
            const userdata = await fetchUserData(userId);
            const {isThereAnyNotificationsForMe, NoOfNotifications} = await isThereAnyNotifications(userId);
            return res.render('main-app-page/search', {userdata, isThereAnyNotificationsForMe, NoOfNotifications, activePage: "Search"});
        } else {
            return res.redirect('/');
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
        req.flash('error_msg', "Internal server error");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
        })
    }

})

app.get('/search/api/searchqueries/:userId/:inputValue', async (req, res) => {
    
    try {

        if (req.session.isLoggedIn && req.session.userId === req.params.userId) {
            const inputValue = req.params.inputValue.trim();
            const userId = req.params.userId.trim();
            const searchedUserProfiles = await searchQueries(inputValue, userId);
            return res.json(searchedUserProfiles);
        }

    } catch (err) {
        console.log("Interval Server Error: ", err);
    }

})

app.get('/search/api/requestToContact/:userId/:accountToRequest/:typeOfRequest', async (req, res) => {

    try {

        if (req.session.isLoggedIn && req.session.userId === req.params.userId) {
            const userId = req.params.userId.trim();
            const accountToRequest = req.params.accountToRequest;
            const typeOfRequest = req.params.typeOfRequest.trim();
            await sendRequest(userId, accountToRequest, typeOfRequest);
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
    }

})

app.get('/search/api/myRequests/:userId', async(req, res) => {

    try {

        if (req.session.isLoggedIn) {
            const userId = req.session.userId;
            const myRequestsData = await myRequests(userId);
            return res.json(myRequestsData);
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
    }

})

// --------------------------------- Show Profile Picture -------------------------------------

app.get('/showProfilePicture/:myUserId/:receiverUserId', async (req, res) => {

    try {

        const userId1 = req.params.myUserId;
        const userId2 = req.params.receiverUserId;
        const IsaContact = await CheckIsaContact(userId1, userId2);

        if (req.session.isLoggedIn && req.session.userId === req.params.myUserId && IsaContact) {
            const userId = req.params.receiverUserId;
            const ProfilePictureURL = await showProfilePicture(userId); 
            return res.render('main-app-page/showProfilePicture', {ProfilePictureURL});
        } else {
            return res.redirect('/contacts');
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
        req.flash('error_msg', "Internal server error");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
        })
    }

})

// ---------------------------------- Send Card ------------------------------------------------

app.get('/sendcard/:myUserId/:receiverUserId', async (req, res) => {

    try {

        const userId1 = req.params.myUserId;
        const userId2 = req.params.receiverUserId;
        const IsaContact = await CheckIsaContact(userId1, userId2);

        if (req.session.isLoggedIn && req.session.userId === req.params.myUserId && IsaContact) {
            return res.render('main-app-page/sendCard');
        } else {
            return res.redirect('/contacts')
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
        req.flash('error_msg', "Internal server error");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
        })
    }
    
})

// ---------------------------------- Contacts --------------------------------------------------

app.get('/contacts', async (req, res) => {

    try {

        if (req.session.isLoggedIn) {
            const userId = req.session.userId;
            const userdata = await fetchUserData(userId);
            const myContacts = await showContacts(userId);
            const {isThereAnyNotificationsForMe, NoOfNotifications} = await isThereAnyNotifications(userId);
            return res.render('main-app-page/contacts', {userdata, myContacts, isThereAnyNotificationsForMe, NoOfNotifications, activePage: "Contacts"});
        } else {
            return res.redirect('/');
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
        req.flash('error_msg', "Internal server error");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
        })
    }

})

// ---------------------------------- Notifications --------------------------------------------------

app.get('/notifications', async (req, res) => {

    try {

        if (req.session.isLoggedIn) {
            const userId = req.session.userId;
            const userdata = await fetchUserData(userId);
            const myRequestNotificationsData = await myRequestNotifications(userId);
            const myRequestConfermationNotificationsData = await myRequestConfermationNotifications(userId);
            const {isThereAnyNotificationsForMe, NoOfNotifications} = await isThereAnyNotifications(userId);
            return res.render('main-app-page/notifications', {userdata, myRequestNotificationsData, isThereAnyNotificationsForMe, NoOfNotifications, myRequestConfermationNotificationsData, activePage: "Notifications"});
        } else {
            return res.redirect('/');
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
        req.flash('error_msg', "Internal server error");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
        })
    }

})

app.get('/notifications/api/requestToContact/:userId/:accountToRequest/:typeOfRequest', async (req, res) => {

    try {

        if (req.session.isLoggedIn && req.session.userId === req.params.userId) {
            const userId = req.session.userId.trim();
            const accountToRequest = req.params.accountToRequest.trim();
            const typeOfRequest = req.params.typeOfRequest.trim();
            await sendRequestConfermation(userId, accountToRequest, typeOfRequest);
        }

    } catch (err) {
        console.log("Internal Error Occurred: ", err);
    }

})

// ---------------------------------- Cards --------------------------------------------------

app.get('/cards', async (req, res) => {

    try {

        if (req.session.isLoggedIn) {
            const userId = req.session.userId;
            const userdata = await fetchUserData(userId);
            const {isThereAnyNotificationsForMe, NoOfNotifications} = await isThereAnyNotifications(userId);
            return res.render('main-app-page/cards', {userdata, isThereAnyNotificationsForMe, NoOfNotifications, activePage: "Cards"});
        } else {
            return res.redirect('/');
        }

    } catch (err) {
        console.log("Internal Server Error: ", err);
        req.flash('error_msg', "Internal server error");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
        })
    }

})

// ---------------------------------- Create Account ------------------------------------------

app.post('/create-account', async (req, res) => {

    if (req.body.userName.trim() && req.body.userId.trim() && req.body.userPassword.trim() && req.body.reEnterPassword.trim()) {

        try {

            const userPassword = req.body.userPassword.trim();
            const reEnterPassword = req.body.reEnterPassword.trim();
            const check_password_results = await check_password(userPassword, reEnterPassword);

            if (check_password_results.status) {

                const userName = req.body.userName.trim();
                const userId = req.body.userId.trim();
                const check_userId_avability_results = await check_userId_avability(userName, userId);

                if (!check_userId_avability_results.status) {

                    req.flash('error_msg', check_userId_avability_results.message);
                    req.session.save((err) => {
                        if (err) {
                            console.log("Error occurred while saving session: ", err);
                        }
                        return res.redirect('/create-account');
                    })

                } else {

                    let url;
                    let publicId;
                    if (!req.file?.buffer) {
                        const upload_picture_results = await upload_pictures();
                        url = upload_picture_results.url;
                        publicId = upload_picture_results.publicId;
                    } else {
                        const upload_picture_results = await upload_pictures(req.file.buffer);
                        url = upload_picture_results.url;
                        publicId = upload_picture_results.publicId;
                    }

                    const hashedUserPassword = check_password_results.userHashedPassword;
                    await save_userdetails_to_create_account(userName, userId, hashedUserPassword, url, publicId);
                    req.session.userName = userName;
                    req.session.userId = userId;
                    req.session.isLoggedIn = true;

                    req.flash('success_msg', "Welcome to Secret Card");
                    req.session.save((err) => {
                        if (err) {
                            console.log("Error occurred while saving session: ", err);
                        }
                        return res.redirect('/cards');
                    })

                }

            } else {

                req.flash('error_msg', check_password_results.message);
                req.session.save((err) => {
                    if (err) {
                        console.log("Error occurred while saving session: ", err);
                    }
                    return res.redirect('/create-account');
                })

            }


        } catch (err) {

            console.log("Internal Error Occured: ", err);
            req.flash('error_msg', "Sorry! An internal error occured!");
            req.session.save((err) => {
                if (err) {
                    console.log("Error occurred while saving session: ", err);
                }
                return res.redirect('/create-account');
            })

        }


    } else {

        req.flash('error_msg', "Please fill all the details!");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
            return res.redirect('/create-account');
        })

    }

})

app.get('/create-account/api/fetchUserId', async (req, res) => {

    try {
        const userId = await fetch_userprofiles_data();
        return res.json(userId);
    } catch (err) {
        res.status(500).json({ error: 'Failed to load user IDs' });
    }

})

app.get('/create-account', (req, res) => {

    if (!req.session.isLoggedIn) {
        return res.render('create-account-page/create-account');
    } else {
        return res.redirect('/cards'); 
    }

})

// ----------------------------------- Home Page ---------------------------------------------

app.get('/', (req, res) => {

    if (!req.session.isLoggedIn) {
        return res.render('home-page/home');
    } else {
        return res.redirect('/cards');
    }

})

// --------------------------------------------------------------------------------------------

const PORT = 3000;
mongoose.connect(MONGODB_URL).then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
        console.log(`server is running at http://localhost:${PORT}`);
    })
}).catch((err) => {
    console.log("Error while connnecting to MongoDB: ", err);
})