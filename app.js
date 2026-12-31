const express = require("express");
const app = express();

const path = require("path");
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine" , "ejs")

app.get("/home",(req,res)=>{
    const students = [
    {
        id: 1,
        name: "Rahul Sharma",
        course: "MERN Stack",
        age: 22,
        feesPaid: true,
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        course: "UI/UX Design",
        age: 21,
        feesPaid: false,
        marks: 45
    },
    {
        id: 3,
        name: "Aman Gupta",
        course: "MERN Stack",
        age: 24,
        feesPaid: true,
        marks: 32
    }
];
    res.render("home",{
        students : students });
})

app.get("/about",(req,res)=>{
    res.render("about");
})

app.get("/dashboard",(req,res)=>{
   const students = [
    {
        id: 1,
        name: "Rahul Sharma",
        course: "MERN Stack",
        age: 22,
        feesPaid: true,
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        course: "UI/UX Design",
        age: 21,
        feesPaid: false,
        marks: 45
    },
    {
        id: 3,
        name: "Aman Gupta",
        course: "MERN Stack",
        age: 24,
        feesPaid: true,
        marks: 32
    }
];
    res.render("dashboard",{
        students : students }
    );

})

app.listen(3000 ,()=>{
    console.log("3000 post")
})