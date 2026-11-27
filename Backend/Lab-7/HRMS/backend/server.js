import express from "express";
import cors from "cors"; 
import dotenv from "dotenv";
import connectDB from "./db.js";
import Employee from "./models/employee.js";
dotenv.config();
connectDB();

app.post("/test-db", async(req,res)=>{
    try{
        const employee = await Employee.create({
            employee name:"Alok ",
            email:"alok@gmail.com",
            Id: "153",
        });
        res.status(201).json({
            message:"Data inserted successfully!",
            data: employee,
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        })
    }
});