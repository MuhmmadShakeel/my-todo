import Todo from '../model/model.js';
export const SingnUP = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Please fill all the fields" });
        }
        const existingUser = await Todo.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists please login instead" });
        }
        const newUser = new Todo({ name, email, password });
        await newUser.save();
        res.status(201).json({ message: "User created successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }   
}


export const Login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Please fill all the fields" });
        }
        const existingUser = await Todo.findOne({ email });
        if (!existingUser) {
            return res.status(400).json({ message: "User does not exist please sign up instead" });
        }   
        if (existingUser.password !== password) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        jwt
        res.status(200).json({ message: "User logged in successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}
