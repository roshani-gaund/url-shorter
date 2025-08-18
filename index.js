const express= require('express');
const path = require('path');
const urlRouter = require('./routes/url');
const {connectToMongoose} = require('./connect');
const url =require('./model/url');
const staticRouter = require('./routes/staticRouter');
const app = express();
const PORT= 3000;
connectToMongoose('mongodb://localhost:27017/urlShortener')
.then(()=>console.log('mongodb connected'));

app.set('view engine', 'ejs');
app.set('views', path.resolve("./views"));
 app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use('/url', urlRouter);

app.use("/", staticRouter);

app.get('/url/:shortId',async(req,res)=>{
    const shortId=req.params.shortId;
    const entry=await url.findOneAndUpdate({
        shortId
    },{$push:{
        visitHistory:{
            timestamp:Date.now(),
        },
    }});
    res.redirect(entry.redirectUrl);

})
app.listen(PORT ,()=>
    console.log(`Server is running on port ${PORT}`));

