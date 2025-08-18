const shortid=require("shortid");
const Url = require('../model/url');
async function handleGenerateNewShortURL(req,res) {
    const body =req.body;
    if(!body.url) 
        return res.status(400).json({error: "Redirect URL is required"});
    
    const shortId= shortid(7);
    await Url.create({
        shortId: shortId,
        redirectUrl: body.url,
        visitHistory: []
    });

    return res.render("home",{shortId: shortId});
  
};
async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await Url.findOne({shortId});
return res.json({totalClicks:result.visitHistory.length,analytics: result.visitHistory});
}
module.exports = {
    handleGenerateNewShortURL,
    handleGetAnalytics,
};