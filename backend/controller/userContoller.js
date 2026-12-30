import user from '../model/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const signup=async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        if(!name || !email || !password){
            return res.json({message:"All Fields are required"});
        }

        const extUser=await user.findOne({email})
        if(extUser){
            return res.json({message:"USer already registered"})
        }
        const hasspass=await bcrypt.hash(password,10)
        
        await user.create({
            name,
            email,
            password:hasspass
        })
        return res.json({message:"USer Register Successfully"})
    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


export const login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({
                message: "All Fields are required"
            });
        }
        const extUser=await user.findOne({email})
        if(!extUser){
            return res.status(404).json({
                message: "User not found"
            });
        }
        const isMatch=await bcrypt.compare(password,extUser.password);
        if(!isMatch){
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }
        const token=jwt.sign(
            {id:extUser._id},
            process.env.JWT_SECRET,
            {expiresIn:'1d'}
        )
        return res.status(200).json({
            message: "Login Successfully",
            token: token,
            user: {
                id: extUser._id,
                name: extUser.name,
                email: extUser.email
            }
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

export const profile=async(req,res)=>{
    try{
        const extUser=await user.findById(req.userId)
        .select('-password')

        if(!extUser){
            return res.status(404).json({
                message: "User not found"
            });
        }
        return res.status(200).json({
            message: "Profile fetched successfully",
            user: extUser
        });
    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
}