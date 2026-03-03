const express = require("express");
const userModel = require("../models");
const app = express();

app.post("/add_user", async (req, res) => {

    const user = new userModel(req.body);
  
    try {
      await user.save();
      res.send(user);
    } catch (error) {
      res.status(500).send(error);
    }
});


// get notes
// app.get("/getusers", (req,res)=>{
//   userModel.find()
// .then(foundUser=>res.json(foundUser))
// }
// )

app.get("/getuser", async (req, res) => {
    const users = await userModel.find({});
  
    try {
      res.send(users);
    } catch (error) {
      res.status(500).send(error);
    }
  });

  app.get("/:id", (req,res) =>{

    res.send(req.params.id)
   
    // try{
    //     const users = await userModel.findById(req.params.id);
    //    res.send(users);
    // } catch (err){
    //     res.status(500).send(err)

    // }
  })

//   patch

// delete

  module.exports = app;