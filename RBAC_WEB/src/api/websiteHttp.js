import http from "./http"

// 获取website
const websiteInfo = (search,params) => {
    const path = "/api/websites"
    params = params?params:{}
    params['search'] = search
    return http.get(path,params)
}

// 获取单个 website 的详细信息
const websiteDetail = (id) => {
    const path = "/api/websites/" + id;
    return http.get(path);
}

// 删除 website 
const websiteDelete = (id) => {
    const path = "/api/websites/" + id;
    return http.delete(path);
}

// 更新 website 
const websiteUpdate = (id,data) => {
    const path = "/api/websites/" + id;
    return http.put(path,data);
}

// 新增 website 
const websiteAdd = (data) => {
    const path = "/api/websites";
    return http.post(path,data);
}

export default{
    websiteInfo,
    websiteDelete,
    websiteDetail,
    websiteUpdate,
    websiteAdd,
}