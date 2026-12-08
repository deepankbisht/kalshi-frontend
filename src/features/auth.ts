import { API_URL } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export const mutation = useMutation({
    mutationFn : async (body:{username:string;password:string;email?:string})=>{
        const res = await axios.post(`${API_URL}/mode`)
    }
})