var express = require('express');
var router = express.Router();
const uniqid = require('uniqid');
const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const URICloud = process.env.CLOUDINARY_URL;

cloudinary.config({URICloud});

router.post('/upload', async (req, res) => {
    const uniqueId = uniqid();
    const photoPath = `./tmp/${uniqueId}.jpg`;
    const resultMove = await req.files.photoFromFront.mv(photoPath);

    if (!resultMove) {

        const resultCloudinary = await cloudinary.uploader.upload(`./tmp/${uniqueId}.jpg`);
        fs.unlinkSync(`./tmp/${uniqueId}.jpg`);

        res.json({ result: true, url: resultCloudinary.secure_url });      
    } else {
        res.json({ result: false, error: resultMove });
    }
});
router.get('/test', (req,res)=>{
    res.json({result:true})
})

module.exports = router;
