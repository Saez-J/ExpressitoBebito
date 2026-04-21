import express from "express";
import CustomerRoutes from "./src/routes/CustomersRoutes.js"
import CustomerLogin from "./src/routes/loginCustomersRoutes.js"
import RegisterCustomer from "./src/routes/RegisterCustomerRoutes.js"
import cookieParser from "cookie-parser";
import cors from "cors"

//Creo una constante que es igual a
//la libreria Express
const app = express();
/*
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    //Permitir el envio de cookies y crendeciales
    credentials: true
}))
    */

app.use(cookieParser());

//Para que la API acepte json
app.use(express.json());

app.use("/api/Customers", CustomerRoutes);
app.use("/api/LoginCustomers", CustomerLogin);
app.use("/api/RegisterCustomer", RegisterCustomer);

 
export default app;
