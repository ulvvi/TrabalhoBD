import express,{ Router } from "express";
import controller from "./Controller";
const router: Router = Router();


router.get('/getData/:requestType', controller.getData);

export default router;