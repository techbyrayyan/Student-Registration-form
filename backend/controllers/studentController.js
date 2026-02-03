import bcrypt from "bcrypt"
import Student from "../models/user.js"

// Register Student Controller
export const registerStudent = async (req, res) =>{
    try{ 
        const { name, whatsapp, password} = req.body;
        
        if(!name || !whatsapp || !password){
            return res.status(400).json({ message: "All fields are required"});
        }

        // Encrypt password
        const hashedPassword = await bcrypt.hash(password, 10);

        const student = new Student ({
            name,
            whatsapp,
            password: hashedPassword,
    })
    await student.save();
    res.json({ message: "Student Registered Successfully!"});
    } catch (error){
        console.error(error);
        res.status(500).json({ message: "Server Error"});
    }  
};