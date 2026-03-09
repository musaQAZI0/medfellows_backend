import axios from "axios";
import { apiPaths } from "./apiPath";
import { printLog } from "../utils/utility"; 

 export default function authGetRequest(apiUrl,isHeaderRequired, isJsonParse,) {

    return new Promise((resolve, reject)=>{
     axios
     .create({
       baseURL: apiPaths.BASEURL,
       responseType: "json",
       timeout: 120 * 1000,
       headers: !isHeaderRequired ? {
         "Content-Type": "application/json; charset=UTF-8",
       } : {
         "Content-Type": "application/json; charset=UTF-8",
         "AUTHENTICATE" : "aGtNOXNpWVk3QUZjTjRKdjlxTytqUjlFWnhBPQo="
       },
     })
     .get(apiUrl).then((res)=>{
       // printLog("Response Main: ", res, true)
         if(isJsonParse != undefined && isJsonParse == true){
             let result = JSON.parse(res.data.d)
             // printLog("Response : ", result, true)
             resolve(result)
         }else{
             let result = res
             // printLog("Response1111 : ", result, true)
             resolve (result.data)
         }
     }).catch((err)=>{
       printLog("Error : ", err, true)
       reject(err)
     })
  
    })
  }