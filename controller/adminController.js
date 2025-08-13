const adminSchema=require("../model/adminModel")
const userSchema=require('../model/userModel')
const bcrypt=require('bcrypt')


const loadLogin=(req,res)=>{
    res.render("admin/login")
}

const login= async (req,res)=>{

    try {

        const {username,password}=req.body
    
        const admin=await adminSchema.findOne({username})

        

        if(!admin){return res.render("admin/login",{msg:"Invalid Credentailes"})}

        const isMatch=await bcrypt.compare(password,admin.password)
       
        if(!isMatch){return res.render("admin/login",{msg:"Password Incorrect"})}
        req.session.admin=true
        res.redirect("/admin/dashboard")
        
    } catch (error) {

        res.send(error)
        
    }
}

const loadDashboard= async(req,res)=>{

    try {
        
          const admin=req.session.admin
  

    if(!admin)return res.redirect("/admin/login")

        const users=await userSchema.find({})
  
    
    res.render("admin/dashboard",{users})


    } catch (error) {

        res.send(error)
        
    }

  
}

const editUser=async (req,res)=>{

    try {

        const {username,password,id}=req.body
const hashedPassword=await bcrypt.hash(password,12)

const user=await userSchema.findOneAndUpdate({_id:id},
    {$set:{username,password:hashedPassword}}
)


res.redirect("/admin/dashboard")
        
    } catch (error) {
        console.log(error)
    }
}


const deleteUser=async(req,res)=>{

    try {

        const {id}=req.params

        const user=await userSchema.findOneAndDelete({_id:id})
        res.redirect("/admin/dashboard")
        
    } catch (error) {
        console.log(error)
    }
}

const addUser=async(req,res)=>{

    try {
        
        const {username,password}=req.body

    const hashedPassword=await bcrypt.hash(password,12)

    const newUser=new userSchema({
        username,
        password:hashedPassword
    })

    await newUser.save()
    res.redirect("/admin/dashboard")

    } catch (error) {
        console.log(error);
        
    }
    

}

const logout=async(req,res)=>{

    req.session.admin=null

    res.redirect("/admin/login")
}
module.exports={loadLogin,login,loadDashboard,editUser,deleteUser,addUser,logout}