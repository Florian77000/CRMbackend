const mongoose = require('mongoose');

const clientSchema = mongoose.Schema({
    name : String,
    lastname: String,
    phone : String,
    email : String,
    address : {
        street : String,
        city : String,
        postCode: String,
    },
    cat : String,
    type : String,
    home : String,
    date : {
        type:Date,
        default: Date.now,
    },

    photos : [
        {
            url : String,
            publicId : String,
            date :  {
                type : Date,
                default : Date.now
            }
        }
    ]
});

const Client = mongoose.model('clients', clientSchema);

module.exports = Client;