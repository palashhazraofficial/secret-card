const express = require('express');
const path = require('path');
const multer = require('multer');
const bodyParser = require('body-parser')
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const MongoDBStore = require('connect-mongodb-session')(session);
require("dotenv").config()

const fetch_userprofiles_data = require('./modules/create-account/fetch_userprofiles_data.js');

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

const storage = multer.diskStorage({
    destination: (req, file, cb) => { 
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
})

const fileFilter = (req, file, cb) => {
    if (["image/jpeg", "image/png", "image/jpg"].includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(null, false);
    }
}

const multerOptions = {
    storage,
    fileFilter
};

app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({extended: true}));
app.use(multer(multerOptions).single('photo'));

app.get('/create-account/api/fetchUserId', async (req, res) => {

    try {
        const userId = await fetch_userprofiles_data();
        return res.json(userId);
    } catch (err) {
        res.status(500).json({ error: 'Failed to load user IDs' });
    }

})

app.post('/create-account', (req, res) => {

    const userName = req.body.userName;
    const userId = req.body.userId;
    const userPassword = req.body.userPassword;
    const reEnterPassword = req.body.reEnterPassword;

    if (userPassword === reEnterPassword) {
        req.flash('success_msg', "Password Matched!");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
            return res.redirect('/create-account');
        })
    }

    
    if (userPassword !== reEnterPassword) {
        req.flash('error_msg', "Password Not Matched!");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
            return res.redirect('/create-account');
        })
    }
})


app.get('/create-account', (req, res) => {
    return res.render('create-account-page/create-account');
})

app.get('/', (req, res) => {
    return res.render('home-page/home');
})

const PORT = 3000;
mongoose.connect(MONGODB_URL).then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
        console.log(`server is running at http://localhost:${PORT}`);
    })
}).catch((err) => {
    console.log("Error while connnecting to MongoDB: ", err);
})