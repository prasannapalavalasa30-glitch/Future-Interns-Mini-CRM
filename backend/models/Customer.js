const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        default: ""
    },

    company: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: ["New", "Contacted", "Converted"],
        default: "New"
    },

    date: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model(
    "Customer",
    customerSchema
);