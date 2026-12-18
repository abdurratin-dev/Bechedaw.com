import { headers } from "next/headers";
import { auth } from "../auth";

export const SERVER_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api/v1";
const user = async () => {
  const session = await auth.api.getToken({
    headers: await headers(), // you need to pass the headers object.
  });
  return session?.token;
};

export const creatApi = async (api: string, data : {}) => {
  const token = await user();
  const res = await fetch(`${SERVER_URL}${api}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res;
};

export const getApi = async(api:string)=>{
  const token = await user();
  const res = await fetch(`${SERVER_URL}${api}`,{
    headers :{
      authorization: `Bearer ${token}`,
    }
  })
  return res
}

export const updateApi = async(api:string,data : {})=>{
  const token = await user()
  const res = await fetch(`${SERVER_URL}${api}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res
}

export const deleteApi = async(api : string , data : {})=>{
  // console.log(data);
   const token = await user()
   const res = await fetch(`${SERVER_URL}${api}?${data}`,{
    method : "DELETE",
    headers : {
      authorization : `Bearer ${token}`,
    },
   })
   return res
}