require('./models/db')
const express = require('express')
const path = require('path')
const handlebars = require('handlebars')
const exphbs = require('express-handlebars')
const {allowInsecurePrototypeAccess} = require('@handlebars/allow-prototype-access')
const bodyparser = require('body-parser')

const studentController = require("./controllers/studentController");
var app = express()

// Middleware
app.use(bodyparser.urlencoded({ extended: false }));
app.use(bodyparser.json());
app.get('/',(req,res) => {
    res.send(`
         <h2>Welcome to student database! </h2>
        <h3>Click here to get access to the <b> <a href="/student/list">Database</a></b></h3>`);
        
});

app.set("views", path.joint(__dirname, "/views/"));

app.engine(
    "hbs",
    exphbs({
        handlebars: allowInsevurePrototypeAccess(handlebars),
        extname: "hbs",
        defaultLayout: "Main/layout/",
    })
);

app.set("view engine", "hbs");

app.listen(3000, () => {
    console.log("server strted at port 3000")

});

app.use("student", studentController);