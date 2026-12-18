"use server"
import { getApi } from "../../server"

export const getOverviwData = async(data : string) =>{
    const res = await getApi(data)
    const result = await res.json()
    return result
}

export const getUserData = async(data : string) =>{
    const res = await getApi(data)
    const result = await res.json()
    return result
}