const express = require("express");

const router= require("./routes/userRoutes")
const app = express();
const port = 3000;

// const user= [{
//     _id:1,
//     name:"Dhruv",
//     age:21
// }]


// app.set("view engine", "ejs");
//middleware

app.use(express.json());

app.use("/api",router)

// app.use(express.static( path.join(__dirname, "public")));


// app.get("/", (req, res) => {
//     res.render("Home" , {
//         name:"SRM"
//     });
// });

// app.get("/users" , (req, res) => {
    
//     res.send(user);
// })

// app.post("/users" , (req, res) => {
//     const name = req.body.name;
//     const age = req.body.age;
//     const _id = user.length + 1;
//     const newUser = {_id,name,age};
//     user.push(newUser);
//     res.send(user);

// })

// app.put("/users/:id" , (req, res) => {
//     const id = req.params.id;
//     const name = req.body.name;
//     const age = req.body.age;
//     if(id>user.length){
//         res.status(404).send("User not found");
//     }
//    else{
//       if(name) user[id-1].name = name;
//       if(age) user[id-1].age = age;
//       res.send(user);

//    }
   
    
// })

// app.delete("/users/:id" , (req, res) => {
//     const id = req.params.id;
//     if(id>user.length){
//         res.status(404).send("User not found");
//     }
//     else{
//         user.splice(id-1,1);
//         res.send(user);
//     }
// })



app.listen(port, () => {
    console.log(`Our first Express app listening at http://localhost:${port}`);
});