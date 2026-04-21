import DriversModel from "../models/DriversModel.js";

//Creo un array de funciones
const driversController = {};

//SELECT
driversController.getDrivers = async (req, res) => {
  try {
    const drivers = await DriversModel.find();
    return res.status(200).json(drivers);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//UPDATE
driversController.updateDrivers = async (req, res) => {
  try {
    //#1- Solicitar los nuevos datos
    let {  name, lastName, licenseNumber, phone, email, password, isActive, isVerified } = req.body;
    //VALIDACIONES
    //Sanitizar
    name = name?.trim();
    email = email?.trim();
    address = address?.trim();

    //validar campos required
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Fields required" });
    }

    //Logintud de carácteres
    if (name.length < 3 || name.length > 15) {
      return res.status(400).json({ message: "Please insert a valid name" });
    }

    //Actualizamos en la base de datos
    const driversUpdated = await DriversModel.findByIdAndUpdate(
      req.params.id,
      {
        name,
        lastName,
        licenseNumber,
        phone,
        email,
        password,
        isActive,
        isVerified,
        loginAttemps,
        timeOut
}, {
      },
      { new: true },
    );

    if (!driversUpdated) {
      return res.status(404).json({ message: "Customer not found" });
    }

    return res.status(200).json({ message: "Customer updated" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// ELIMINAR
driversController.deleteDriver = async (req, res) => {
  try {
    const deletedDriver = DriversModel.findByIdAndDelete(req.params.id);

    if (!deletedDriver) {
      return res.status(404).json({ message: "Customer not found" });
    }

    return res.status(200).json({ message: "Customer deleted" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default driversController;
