/*
    Campos:
    Name
    LastName
    LicenseNumber
    Phone
    Email
    password
    isActive
    isVerified
    loginAttemps
    timeOut
*/

import { Schema, model } from "mongoose";

const DriversSchema = new Schema({
    name: {type: String},
    lastName: {type: String},
    licenseNumber: {type: Number},
    phone: {type: String},
    email: {type: Number},
    password: {type: String},
    isActive: {type: Boolean},
    isVerified: {type: Boolean},
    loginAttemps: {type: Number},
    timeOut: {type: Date},
}, {
    timestamps: true,
    strict: false
})

export default model("Drivers", DriversSchema)