"use server"
import { getApi, creatApi, updateApi, deleteApi } from "../../server"

export const getUserData = async(endpoint: string) => {
    const res = await getApi(endpoint)
    const result = await res.json()
    return result
}

export const createUserData = async(endpoint: string, data: {}) => {
    const res = await creatApi(endpoint, data)
    const result = await res.json()
    return result
}

export const updateUserData = async(endpoint: string, data: {}) => {
    const res = await updateApi(endpoint, data)
    const result = await res.json()
    return result
}

export const deleteUserData = async(endpoint: string) => {
    const res = await deleteApi(endpoint, {})
    const result = await res.json()
    return result
}