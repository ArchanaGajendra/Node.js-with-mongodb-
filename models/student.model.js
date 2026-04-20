const mongoose = require('mongoose')


var studentschema = new mangoose.Schema({
    fillName: {
        type: String,
        require: 'This field is required'
    },

    email: {
        type: String, 
        required: 'This is required'
    },
    mobile: {
        type: Number, 
        required: 'This is required'
    },
    city: {
        type: String, 
        required: 'This is required'
    }
})

momgoose.model('Student', studentschema);