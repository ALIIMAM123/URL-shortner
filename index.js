import 'dotenv/config'

import express from 'express';
import userRouter from './routes/user.routes.js'
import {authenticationMiddleware} from './middleware/auth.middleware.js'
import  urlsRouter from './routes/url.route.js'

const app = express();
const PORT  = process.env.PORT ?? 8000;

app.use(express.json())
app.use(authenticationMiddleware)

app.get('/' , (req,res) => {
    res.json({status:'server is up and running .....'});
})

app.use('/user', userRouter)
app.use(urlsRouter)


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})
