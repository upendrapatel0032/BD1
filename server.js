// Server Instantiate
const express = require("express");
const app = express();

// Used to  parse request body in express -> put,post
const bodyParser = require('body-parser');
// specifically parse JSON data & add it to the request.Body object
app.use(bodyParser.json());


// activeate the server on the 3000 port
app.listen(3000, () =>{
console.log("Severs  Started at port no. 3000")
    
});

// Routes

app.get('/', (req,res) => {
    res.send("Heloo ji kaise ho sab lod")
})

app.post('/api/cars',(reauest,response)=>{
    const{name, brand } = reauest.body;
    console.log(name);
    console.log(brand);
    response.send("Car is submitted Sucessfully")
}
)

const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://upendrapatel8960269132:upendrapatel8960269132@cluster0.8n8zhrk.mongodb.net/',{
    useNewUrlParser:true,
    useUnifiedTopology:true
})

.then(() =>{console.log("Connection succesfully")})
.catch((error) => {console.error("Recived an error")});
