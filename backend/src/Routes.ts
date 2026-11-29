import express,{ Router } from "express";
import controller from "./Controller";
const router: Router = Router();


router.get('/gasto-por-partido', controller.gastoPorPartido);
export default router;