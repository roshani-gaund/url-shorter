const express= require('express');
const urlRouter = require('./routes/url');
const {connectToMongoose} = require('./connect');
const url =require('./model/url');

const app = express();
const PORT= 3000;
connectToMongoose('mongodb://localhost:27017/urlShortener')
.then(()=>console.log('mongodb connected'));
app.use(express.json());
app.use('/url', urlRouter);

app.get('/:shortId',async(req,res)=>{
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

