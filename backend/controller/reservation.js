import ErrorHandler from '../error/error.js';
import ErrlorHandler from '../error/error.js';

import {Reservation } from '../models/reservationSchema.js';


export const sendReservation = async(req, res, next)=>{
    const {firstName, lastname, email, phone, date, time} = req.body;
    if(!firstName || !lastname || !email || !phone || !date || !time )
    {
        return next(new ErrlorHandler("please fill full reservation form!" 4000));
    }
    try{
await Reservation.create(firstName, lastname, email, phone, date, time);
res.status(200).json({
    success: true,
    message: "Reseervation sent successfull!",
});
    }

    catch (error) 
    {
if(error.name === " validationError")
{
    const validationErrors = Object.values(errors.error).map((err) => err.message
);
return  next(new ErrorHandler(validationErrors.join(" , "), 400));
}
         
    }
    return next(error);

};