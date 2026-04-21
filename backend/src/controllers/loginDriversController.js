import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
 
import { config } from "../../config.js";
import DriversModel from "../models/DriversModel.js";
 
const loginDriversController =  {}
 
loginDriversController.login = async (req, res) => {
    try {
        const { email, password } = req.body;      
 
        const DriversFound = await DriversModel.findOne({ email });
        if (!DriversFound) {
            return res.status(404).json({ message: "Customer not found" });
        }
 
        //verificar que la cuenta no este bloqueada
        if (DriversFound.timeOut && DriversFound.timeOut > Date.now()) {
            return res.status(403).json({ message: "Account is blocked" });
        }
 
 
        const isMatch = await bcrypt.compare(password, DriversFound.password);
        if (!isMatch) {
            // Si la contraseña es incorrecta, incrementamos el contador de intentos fallidos
            DriversFound.loginAttempts = (DriversFound.failedLoginAttempts || 0) + 1;
                await DriversFound.save();                                                                                                                                                                                                
            if (DriversFound.loginAttempts >= 5) {
                DriversFound.timeOut = Date.now() + 5 * 60 * 1000; // Bloqueo por 15 minutos
            }
 
            await DriversFound.save();
 
            return res.status(403).json({ message: "Account is wrong password" });
        }
 
        DriversFound.loginAttempts = 0; // Reiniciar el contador de intentos fallidos
        DriversFound.timeOut = null;
 
 
            const token = jsonwebtoken.sign({ id: DriversFound._id ,userType:"customer"},
                   
            config.JWT.secret,
 
            { expiresIn: "30d"}
        )
 
        //el token lo guardamos en una cookie
        res.cookie("authCookie", token,)
 
           return res.status(200).json({ message: "Login successful", token });
       
        } catch (error) {
            console.log(error+"error en el login");
        return res.status(500).json({ message: "Internal server error" });
    }
};
 
export default loginDriversController;
 