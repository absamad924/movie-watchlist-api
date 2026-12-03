import {prisma} from '../config/db.js'
import bcrypt from 'bcryptjs'
import { generateToken } from '../utils/generateToken.js'

const register = async (req, res) => {

   const {name, email, password} = req.body

   const userExist = await prisma.user.findUnique({
    where: {email: email}
   })
   
   if (userExist) {
    res.status(400).json({error: "user with this email already exist"})
   }

   const salt = await bcrypt.genSalt(10);
   const harshedPassword = await bcrypt.hash(password, salt);

   const user = await prisma.user.create({
    data: {
        name,
        email,
        password: harshedPassword
    }
   });

   const token = generateToken(user.id, res)
   res.status(201).json({
     status: "success",
     data: {
        id: user.id, 
        name: name,
        email: email,
     },
     token
   })
}

const login = async (req, res) => {
    const {email, password} = req.body;

    const user = await prisma.user.findUnique({
        where: {email: email}
    });

    const IsPasswordValid = user &&  (await bcrypt.compare(password, user.password));

    if (!user || !IsPasswordValid) {
       return res.status(401).json({
            status: "error", 
            message: "invalid email or password"
        });
    }

    const token = generateToken(user.id, res)
    res.status(200).json({
        status: "success",
        message: "Login Successful",
        data: {
            user: {
                id: user.id,
                email: email,
            },
            token
        }
    })
};

const logout = async (req, res) => {
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0)
    });
    res.status(200).json({
        status: 'successful',
        message: "logout successfully"
    })
}

const resetPassword = async (req, res) => {
    try {
         const{newPassword} = req.body;

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(newPassword, salt)
    await prisma.user.update({
        where: {id: req.params.id},
        data:{
            password: hashedPassword,
        }
    })
    res.status(200).json({
        status: "success",
        message: "password updated successfully"
    })
    } catch (error) {
        res.status(400).json({
            status: "error",
            message: error.message
        })
    }
   

}

export {register, login, logout, resetPassword}