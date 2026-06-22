const express = require("express");
const router = express.Router();

const Customer = require("../models/Customer");


// GET ALL CUSTOMERS

router.get("/", async (req, res) => {

    try {

        const customers =
        await Customer.find()
        .sort({ date: -1 });

        res.json(customers);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});



// ADD CUSTOMER

router.post("/", async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            company,
            status
        } = req.body;


        if (!name || !email) {

            return res.status(400).json({
                message: "Name and Email are required"
            });

        }


        const customer =
        await Customer.create({

            name,
            email,
            phone,
            company,
            status

        });


        res.status(201).json(customer);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});



// UPDATE CUSTOMER

router.put("/:id", async (req, res) => {

    try {

        const updatedCustomer =
        await Customer.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true
            }

        );

        res.json(updatedCustomer);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});




// DELETE CUSTOMER

router.delete("/:id", async (req, res) => {

    try {

        await Customer.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Customer Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


module.exports = router;