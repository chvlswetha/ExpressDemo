import express from 'express';

const app = express();
const port = 3002;


app.get('/home', (req,res) => {
  console.log("new request received");
  res.send("Hello World!");
})


app.listen(port, () => {
    //this callback will be exewcuted when the server is running and listening for requestes on the port 3000

  console.log(`Server is running on port ${port}`);
});
