import express from 'express';
import router from './routes/formRoutes.js'
import dotenv from 'dotenv'
import cors from 'cors'
const app = express();
const port = 3000;

dotenv.config()

app.use(cors())
app.use(express.json())

app.get('/', (req, res)=> {
    res.send("Hello from backend...")
})

app.use('/form', router)

app.listen(port, () => {
    console.log(`App is listening on port: ${port}`);
})
