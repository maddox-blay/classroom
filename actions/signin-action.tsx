"use server"
import { signIn } from "@/auth";

export async function SignInAction(email:string, password:string){
    await signIn("credentials",
        { 
        email,
        password,
        redirectTo: "/" 
        }
    )
}