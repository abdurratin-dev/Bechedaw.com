"use server"
import { getApi } from "../../server"

export const getAdminData = async(data : string) =>{
    const res = await getApi(data)
    const result = await res.json()
    return result
}
