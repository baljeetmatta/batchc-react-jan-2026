import { createContext } from "react"

export type UserType={
    name:string
}
export const UserContext=createContext<UserType|null>(null);