import path from "path"
import { fileURLToPath } from "url";

import express from "express"
import dotenv from "dotenv"

import { databaseConnection } from "./src/config/db.js"
import { loggerWithMorgan } from "./src/config/logger.js"

import { ApiError, errorHandler } from "./src/middleware/globalErrorHandler.js"

import { router as UserRoutes } from "./src/modules/Users/UserServices/UserRoute.js"
import { router as AuthRoutes } from "./src/modules/Users/AuthServices/authRoutes.js"

// .env
dotenv.config({path: ".env"})

// connect with database
databaseConnection()

// dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// express app
const app = express()

// middelware
loggerWithMorgan(app)
app.use(express.json())
// to make folder uploads is serve to application
app.use(express.static(path.join(__dirname , "uploads")))


// mount routes
app.use("/api/v1/users" , UserRoutes)
app.use("/api/v1/auth" , AuthRoutes)

// if not found route
app.use( (req , res , next)=> {
    next(ApiError(`can't find this route ${req.originalUrl}` , 404))
})

errorHandler(app)


const PORT = process.env.PORT
const server = app.listen(PORT , () => {
    console.log(`App Running on port >>> ${PORT}`)
})


// unhandeled rejection error
process.on('unhandledRejection' , (err) => {
    console.error(`Unhandled Rejection Error >>>> ${err}`)
    // here >> if any api requests , >>> wait for completing it and shut down
    server.close(()=> {
        console.error(`app is shutting down`)
        process.exit(1)
    })
})