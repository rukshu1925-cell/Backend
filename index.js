let express = require("express")

let app = express()

require("dotenv").config()

let port = process.env.PORT

let body = require("body-parser")

app.use(body.json())

let cors = require("cors")

app.use(cors())

let bcrypt = require("bcrypt")

//mongodb

let mongoose = require("mongoose")

let url = process.env.URL

mongoose.connect(url).then(() => console.log("Db Connected"))

//mongodb


//crud operation 

let usrschema = {
    Name: String,
    Email: String,
    Password: String,
    Age: Number
}

let user = mongoose.model("USER_RUKSANA", usrschema)


//post

app.post("/post", async (req, res) => {
    let { Name, Email, Password, Age } = req.body
    let users = await user.findOne({ Email: Email })
    if (users) {
        res.json({ msg: "User Already Exists" })
    } else {
        let hashed = await bcrypt.hash(Password, 10)
        let data = new user({ Name, Email, Password: hashed, Age })
        await data.save()
        res.json({ msg: "Data Saved Successfully", data })
    }
})

//app.get

app.get("/afril", async (req, res) => {
    let data = await user.find()
    res.json({ msg: "Data Getting Successfully", data })
})

app.put("/put/:id", async (req, res) => {
    let { id } = req.params
    let data = await user.findOne({ _id: id })
    console.log(data)
    data.Name = req.body.Name
    data.Email = req.body.Email
    await data.save()
    res.json({ msg: "Data updated Successfully", data })
})


app.delete("/del/:id", async (req, res) => {
    let { id } = req.params
    let data = await user.findByIdAndDelete({ _id: id })
    res.json({ msg: "Data Deleted Successfully", data })
})



app.listen(port, () => console.log("Server running on", port))