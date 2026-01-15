import  {signup}  from "../controller/usercontroller.js";
import { Router } from "express";

const userRouter=Router();
userRouter.post('/signup',signup);

export default userRouter;