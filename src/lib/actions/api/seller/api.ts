"use server"
import { getApi, creatApi, updateApi, deleteApi } from "../../server"

export const getSellerData = async(endpoint: string) => {
    const res = await getApi(endpoint)
    const result = await res.json()
    return result
}

export const createSellerData = async(endpoint: string, data: {}) => {
    const res = await creatApi(endpoint, data)
    const result = await res.json()
    return result
}

export const updateSellerData = async(endpoint: string, data: {}) => {
    const res = await updateApi(endpoint, data)
    const result = await res.json()
    return result
}

export const deleteSellerData = async(endpoint: string) => {
    const res = await deleteApi(endpoint, {})
    const result = await res.json()
    return result
}