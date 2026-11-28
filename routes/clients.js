var express = require('express');
var router = express.Router();

require ("../models/connection")
const Client = require("../models/client")

const cloudinary = require("../config/cloudinary");
const uniqid = require('uniqid');
const fs = require('fs');

router.get('/', (req, res) => {
    Client.find().then((data) => {
    res.json({result:true, data})
    })
});

router.get('/:id', (req,res) => {
    const id = req.params.id;
    Client.findById(id).then((data) => {
        res.json({result:true, data})
    })
});

router.post('/add', (req,res) => {
    const newClient = new Client ({
        name:req.body.name,
        lastname:req.body.lastname,
        phone : req.body.phone,
        email : req.body.email,
        address: {
            street : req.body.address.street,
            city : req.body.address.city,
            postCode : req.body.address.postCode,
        },
        cat:req.body.cat,
        type : req.body.type,
        home : req.body.home,
    })
    newClient.save().then(() => {
        res.json({result:true})
    })
})

router.delete('/:id/delete',(req,res) => {
    const id = req.params.id;
    Client.findByIdAndDelete(id).then((data) => {
        res.json({result:true})
    })
    })


router.post('/upload', async (req, res) => {
 const photoPath = `./tmp/${uniqid()}.jpg`;
 const resultMove = await req.files.photoFromFront.mv(photoPath);

 if (!resultMove) {
   res.json({ result: true });      
 } else {
   res.json({ result: false, error: resultMove });
 }
});


module.exports = router;

