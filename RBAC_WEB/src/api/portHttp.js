import http from "./http"

// 获取website
const portInfo = (search,params) => {
    const path = "/api/port"
    params = params?params:{}
    params['search'] = search
    return http.get(path,params)
}

// const portInfoRecords = (size,params) => {
//     const path = "/api/port-records"
//     params = params?params:{}
//     params['size'] = size
//     return http.get(path,params)
// }

// 获取单个 website 的详细信息
const portDetail = (id) => {
    const path = "/api/port/" + id;
    return http.get(path);
}

// 删除 website 
const portDelete = (id) => {
    const path = "/api/port/" + id;
    return http.delete(path);
}

// 更新 website 
const portUpdate = (id,data) => {
    const path = "/api/port/" + id;
    return http.put(path,data);
}

// 新增 website 
const portAdd = (data) => {
    const path = "/api/port";
    return http.post(path,data);
}

export default{
    portInfo,
    // portInfoRecords,
    portDelete,
    portDetail,
    portUpdate,
    portAdd,
}