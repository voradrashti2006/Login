// const express = require('express');
// const mysql = require('mysql');
// const cors = require('cors');


// const app = express();
// app.use(express.json());
// app.use(cors());
// const db = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "", 
//     database: "crud",
// });
// app.post('/login' , (req, res) => {
//     const sql = "SELECT * FROM login WHERE username = ? AND Password = ?";
//     db.query(sql, [req.body.email, req.body.password], (err, data) => {
//         if(err) return res.json("Error");
//         if(data.length > 0){
//             return res.json("Login Successfully")
//         }
//         else{
//              return res.json("No Record")
//         }
//     })
// })
// app.listen(3001,() => {
//     console.log("Listening...");
    
// })



const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crud",
});

// DB connect check
db.connect((err) => {
    if(err){
        console.log("Database Connection Failed:", err);
    } else {
        console.log("Database Connected Successfully");
    }
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;

    console.log("Received:", email, password); // ✅ inspect/log

    const sql = "SELECT * FROM login WHERE email = ? AND password = ?";
    
    db.query(sql, [email, password], (err, data) => {
        if(err){
            console.log("DB Error:", err);
            return res.json("Error");
        }

        if(data.length > 0){
            console.log("Login Successfully"); // ✅ log
            return res.json("Login Successfully");
        } else {
            console.log("No Record"); // ✅ log
            return res.json("No Record");
        }
    });
});

app.listen(3001, () => {
    console.log("Server Running on port 3001");
});