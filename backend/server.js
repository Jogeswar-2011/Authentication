const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
const bcryptjs=require('bcryptjs')
const jwt=require('jsonwebtoken')

const app=express()
const ACCESS_SECRET="myaccesssecret"
const REFRESH_SECRET="myrefreshsecret"

app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://localhost:27017/")
.then(()=>{console.log("connected")})
.catch((err)=>{console.log(err)})

const schema=new mongoose.Schema({
    name:String,
    password:String,
    email:String,
})

const Data=mongoose.model("Data",schema)

const verifyToken=(req,res,next)=>{
    const token=req.headers.authorization;

    if(!token){
        return res.status(401).json({message:"token missing"});
    }
    try{
        const verified=jwt.verify(token,ACCESS_SECRET);
        req.user=verified;
        next();
    }catch(err){
        res.status(404).json({message:"invalid token"})
    }
}

app.get("/profile", verifyToken, (req, res) => {
    res.status(200).json({
        message: "Protected route accessed",
        user: req.user
    });
});

app.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body

        if(!email||!password){
            return res.status(400).json({message:"enter the required credentials"})
        }
        const userr=await Data.findOne({email});
        if(!userr){
            return res.status(404).json({message:"user not found"})
        }

        const isMatch=await bcryptjs.compare(password,userr.password)
        if(!isMatch){
            return res.status(401).json({message:"invalid password"})
        }

        const accesstoken=jwt.sign({id:userr._id,name:userr.name},ACCESS_SECRET,{expiresIn:"1h"})
        const refreshtoken=jwt.sign({id:userr._id},REFRESH_SECRET,{expiresIn:"7d"})

        res.status(200).json({
            message:"Login successfull",
            accesstoken,
            refreshtoken
        })


    }catch(err){
        res.status(500).json({message:"error"})
    }
})

app.post("/user",async(req,res)=>{
    try{
        const {name,email,password}=req.body
        if(!name||!email||!password){
            return res.status(400).json({message:"please enter all required credentials"})
        }
        if(await Data.findOne({email})){
            return res.status(404).json({message:"email already exists"})
        }
        const hashedpassword=await bcryptjs.hash(password,10)
        const newuser=new Data({
        name:name,
        password:hashedpassword,
        email:email,
    })
    await newuser.save()
    res.status(200).json({message:"signed successfully"})
    }catch(err){
        res.status(500).json({message:"error"})
    }
})

app.listen(3000,()=>{
    console.log("Server running on the port 3000")
})
