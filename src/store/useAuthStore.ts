import { create } from "zustand";
import { persist } from "zustand/middleware";

type User = {
    id : number,
    username : string
}

type AuthStore = {
    user : User| null
    isAuthenticated : boolean
    isLoading : boolean
    login : (user:User)=>void;
    logout : ()=>void;
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set) => ({
            user : null,
            isAuthenticated : false,
            isLoading : false,
        
            login: (user) => set({user,isAuthenticated:true, isLoading:false}),
            logout:()=>set({user:null,isAuthenticated:false,isLoading:false})
        }),
        {name : "user"}
    )
)

