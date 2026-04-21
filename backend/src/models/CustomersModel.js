/*
Campos:
    name
    lastName
    phone
    email
    password
    address
    isVerified
    loginAttemps
    timeOut
*/

import { Schema, model } from "mongoose";

const customersSchema = new Schema({
    name: {type: String},
    lastName: {type: String},
    email: {type: String},
    password: {type: String},
    phone: {type: Number},
    address: {type: String},
    isVerified: {type: Boolean},
    loginAttemps: {type: Number},
    timeOut: {type: Date},
}, {
    timestamps: true,
    strict: false
})

export default model("Customer", customersSchema)