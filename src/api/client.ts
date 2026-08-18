export async function apiRequest<T>(path:string, options:RequestInit={}):Promise<T>{
 const response=await fetch(`/api/v1${path}`,{headers:{'Content-Type':'application/json',...(options.headers??{})},...options});
 if(!response.ok) throw new Error((await response.json().catch(()=>({message:'Request failed'}))).message);
 return response.json() as Promise<T>;
}
