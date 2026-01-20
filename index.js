const express = require('express')
const app = express();
app.use(express.json());

const {UserModel , TodoModel} = require("./db")

const jwt = require('jsonwebtoken')
const JWT_SECRET = "maiapnifavoritehu"




app.post('/signup', async (req,res)=>{
    const email = req.body.email
    const password = req.body.password
    const name = req.body.name

    await UserModel.create({
        email : email,
        password: password,
        name: name
    })

    res.json({
        msg : "You are now logged in!!"
    })

})

app.post('/signin', async (req,res)=>{
    const email = req.body.email
    const password = req.body.password 
    
    const user = await UserModel.findOne({
        email: email,
        password: password
    })

    if (user) {
        const token = jwt.sign({
            id: user._id.toString()
        }, JWT_SECRET)

        res.json({
            token: token
        })
    } else {
        res.status(403).json({
            message: "incorrect credentails"
        })
    }
})

function auth(req,res,next){
    const token = req.headers.token
    const decodedData = jwt.verify(token, JWT_SECRET)

    if (decodedData.id) {
        req.userId = decodedData.id
        next();

    } else {
        res.status(403).json({
            msg: "You are not logged in."
        })
    }

}

app.post('/todo',auth, async (req,res)=>{
    const userId = req.userId
    const done = req.body.done
    const title = req.body.title
    await TodoModel.create({
        title,
        userId,
        done
    })
    res.json({
        msg: userId
    })
})

app.get('/todos',auth, async (req,res)=>{
    const userId = req.userId

    const users = await TodoModel.findOne({
        userId: userId
    })
})

app.listen(3000);