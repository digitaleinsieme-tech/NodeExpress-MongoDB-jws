//main dep
const express = require('express');
const app = express();
const responseTime = require('response-time');
const path = require('path');
const expressLayouts = require("express-ejs-layouts");


//env dep
require('dotenv').config();
const HOST = process.env.HOST;
const PORT = process.env.PORT;


//mongoDB
const connectDB = require('./config/db');
connectDB();


//template engine
app.set('views', './views'); //not essential with below set
app.set('view engine', 'ejs');

//express-ejs-layouts for creating common loyut
app.use(expressLayouts);


//disable info about frame from server / app.set("x-powered-by", false)
app.disable('x-powered-by'); 


//Helper---
//error helper
const ErrorHelper = require('./helper/error-helper');


//middleware---------------........................
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

    
//static
app.use(express.static(path.join(__dirname, "public")));

//cookies handle for auth (mongodb)
const cookieParser = require("cookie-parser");
app.use(cookieParser());


//response time
app.use(responseTime());


//morgan logger
const {morganLogger} = require('./logger/logger-morgan');
app.use(morganLogger('./logs', 'serverLog.txt'));

const { checkAuth } = require("./middleware/mdb/verifyAccessToken");
app.use(checkAuth);

//routes-------------------------------------------
app.get('/', (req, res)=>{
    res.render('home', {
        title: 'Home',
        sectionTitle: "Home",
        mainContent: "Welcome Home",
        user: req.user ? {
            name: req.user.name,
            role: req.user.role
        } : null
    })
})

//MongoDB routes
app.use('/mdb', [
    require('./routes/MongoDB/mdb-user'),
    require('./routes/MongoDB/mdb-all-users'), 
    require('./routes/MongoDB/mdb-login'),
    require('./routes/MongoDB/mdb-logout'),
    require('./routes/MongoDB/mdb-register'),
    require('./routes/MongoDB/mdb-admin'),
    require('./routes/MongoDB/mdb-refreshT')
]);

//routes-------------------------------------------


//middleware error ath the end
const {errorHandler} = require('./middleware/err-middleware');
app.use(errorHandler);


//server started
app.listen(PORT, ()=>{
    console.log('server started at port:', PORT);
    console.log('Host:', HOST);
});
