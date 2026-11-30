
import { api } from "./api";

export const query = async(requestType:number)=>{
    try{
        const response = await api.get(`/getData/${requestType}`);
        return response.data;
    }catch(error:any){
        console.log(error.message)
    }
}