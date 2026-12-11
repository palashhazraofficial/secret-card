const express = require('express');
const path = require('path');

const app = express();
app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.static(path.join(__dirname, "public")));

app.get('/create-account', (req, res) => {
    return res.render('create-account-page/create-account')
})

app.get('/', (req, res) => {
    return res.render('home-page/home');
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`server is running at http://localhost:${PORT}`);
})