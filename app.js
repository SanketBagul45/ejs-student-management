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
    },
     {
        id: 4,
        name: "Arjun Patel",
        course: "Full Stack Development",
        age: 23,
        feesPaid: true,
        marks: 78
    },
    {
        id: 5,
        name: "Neha Desai",
        course: "Data Science",
        age: 21,
        feesPaid: false,
        marks: 88
    },
    {
        id: 6,
        name: "Karan Mehta",
        course: "Java Programming",
        age: 22,
        feesPaid: true,
        marks: 35
    },
    {
        id: 7,
        name: "Pooja Shah",
        course: "Web Development",
        age: 20,
        feesPaid: false,
        marks: 64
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
    },
    {
        id: 4,
        name: "Arjun Patel",
        course: "Full Stack Development",
        age: 23,
        feesPaid: true,
        marks: 78
    },
    {
        id: 5,
        name: "Neha Desai",
        course: "Data Science",
        age: 21,
        feesPaid: false,
        marks: 88
    },
    {
        id: 6,
        name: "Karan Mehta",
        course: "Java Programming",
        age: 22,
        feesPaid: true,
        marks: 35
    },
    {
        id: 7,
        name: "Pooja Shah",
        course: "Web Development",
        age: 20,
        feesPaid: false,
        marks: 64
    }
];
    res.render("dashboard",{
        students : students }
    );

})

app.listen(3000 ,()=>{
    console.log("3000 post")
})
