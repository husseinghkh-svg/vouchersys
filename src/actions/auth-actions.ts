"use server"
import { signIn } from "@/auth"
import { redirect } from "next/navigation"
import { AuthError } from "next-auth"

export async function loginAction(_prevState: unknown, formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    console.log("Login attempt:", email)

    try {
        await signIn("credentials", {
            email,
            password,
            redirect: false,
        })
    } catch (error) {
        console.error("Auth error:", error)
        if (error instanceof AuthError) {
            return { error: "بيانات الدخول غير صحيحة" }
        }
        throw error
    }
    redirect("/admin")
}
