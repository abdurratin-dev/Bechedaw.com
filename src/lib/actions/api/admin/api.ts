"use server"
import { getApi, creatApi, updateApi, deleteApi } from "../../server"

export const getAdminData = async(data : string) =>{
    const res = await getApi(data)
    const result = await res.json()
    return result
}

export const postAdminData = async(endpoint: string, data: {}) => {
    const res = await creatApi(endpoint, data)
    const result = await res.json()
    return result
}

export const patchAdminData = async(endpoint: string, data: {}) => {
    const res = await updateApi(endpoint, data)
    const result = await res.json()
    return result
}

export const deleteAdminData = async(endpoint: string) => {
    const res = await deleteApi(endpoint, {})
    const result = await res.json()
    return result
}