
import axios from "axios";
import { apiPaths } from "./apiPath";

export default function authRequestMultipart(apiUrl, postBody,isHeaderRequired, isJsonParse,) {


   return new Promise((resolve, reject)=>{
    axios
    .create({
      baseURL: apiPaths.BASEURL,
      responseType: "json",
      timeout: 120 * 1000,
      headers: !isHeaderRequired ? {
        "Content-Type": "multipart/form-data",
      } : {
        "Content-Type": "multipart/form-data",
        "AUTHENTICATE" : "aGtNOXNpWVk3QUZjTjRKdjlxTytqUjlFWnhBPQo="
      },
    })
    .post(apiUrl, postBody).then((res)=>{
        if(isJsonParse != undefined && isJsonParse == true){
            let result = JSON.parse(res.data.d)
            resolve(result)
        }else{
            let result = res
            resolve (result.data)
        }
    }).catch((err)=>{
        reject(err)
    })

   })
}

