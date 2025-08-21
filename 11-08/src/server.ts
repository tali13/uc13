import express,{Application, json, Request } from "express";
import router  from "./routes/UserRoutes";
import { usuarios } from "./models/User";

const app :Application = express ();//objeto
const PORT: number = 3000;//porta


app.use(express.json());//API json
app.use(router);//API userRouter




app.listen(PORT, ():void=>{
    console.log (`🍷 servidor esta funcionado em htpp://localhost:${PORT}`);
})