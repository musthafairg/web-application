const userSchema=require('../model/userModel')
const bcrypt=require('bcrypt')

const registerUser= async (req,res)=>{

    try {
        const {username,password}=req.body

        const user=await userSchema.findOne({username})

        if (user){
            return res.render("user/register",{msg:"User already exists"})
        }

        const hashedPassword=await bcrypt.hash(password,12)

        const newUser=new userSchema({
            username,
            password:hashedPassword
        })

        await newUser.save()
        res.render("user/login",{msg:"User created successfully"})
    } catch (error) {
        res.render("user/register",{msg:"Something went wrong..!"})
    }

}
const login= async(req,res)=>{

    const {username,password}=req.body

    const user= await userSchema.findOne({username})

    if(!user){return res.render("user/login",{msg:"User does not exist"})}

    const isMatch= await bcrypt.compare(password,user.password)
    if(!isMatch){return res.render("user/login",{msg:"Incorrect Password"})}

    req.session.user=true
    res.redirect("/user/home")
}


const loadRegister=(req,res)=>{
    res.render('user/register')
}

const loadLogin=(req,res)=>{
    res.render("user/login")
}

const logout= (req,res)=>{
    req.session.user=null
    res.redirect("/user/login")
}

const loadHome=(req,res)=>{
    res.render("user/home")
}

module.exports = {registerUser,loadLogin,loadRegister,login,logout,loadHome}