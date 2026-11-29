import {Request, Response} from 'express';
import connection from './config/database';

class Controller{
    static async gastoPorPartido(req: Request, res: Response){
        try{
            const query = "";
        }catch(error:any){
            return res.status(500).json({message: error.message});
        }
    }
}

export default Controller;