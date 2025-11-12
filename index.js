const express= require('express');
const app= express();
const port=4000;

app.get('/', (req,res) =>{
    res.send('Hello World!');
})

app.get('/twitter', (req,res) => {
    res.send('Prashant Naik');
})

app.get('/login', (req,res) => {
    res.send("<h1>user login...</h2>");
})

app.get('/youtube', (req,res) => {
    res.send("<h1>Code Aur Chai</h1>");
})
app.listen(port, () => {
    console.log(`post is listening on ${port}`);
}) 