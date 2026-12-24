import { getUserData } from "./api/user/api";
const getCategory = await getUserData("/category")
export const category = ()=>{
    return getCategory
}