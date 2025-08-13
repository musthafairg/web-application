const express=require('express')
const app=express()
const userRouter=require("./routes/user")
const adminRouter=require("./routes/admin")
const path=require('path')
const hbs=require('hbs')
const connectDB = require('./db/connectDB')
const session=require('express-session')
const nocache=require('nocache')

app.use(nocache())
app.use(session({
    secret: "my_secret_key",
    resave: false,
    saveUninitialized: true,
    cookie: {
      maxAge: 1000*60*60*24 ,
      httpOnly: true,
      secure: false,
    },
}))

app.set('views',path.join(__dirname,'views'))
app.set('view engine','hbs')
app.use(express.static('public'))

app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.use('/user',userRouter)
app.use('/admin',adminRouter)

connectDB()
app.listen(3000,()=>{
    console.log('***************************')
    console.log('Server running on port 3000')
    console.log('***************************')
})