import http from "./http"

// 获取keepalived
const keepalivedInfo = () => {
    const path = "/api/keepalived"
    return http.get(path)
}

// 修改keepalived
const keepalivedUpdate = (id,data) => {
    const path = "/api/keepalived/"+id
    return http.put(path,data)
}

// 新增keepalived
const keepalivedAdd = (data) => {
    const path = "/api/keepalived"
    return http.post(path,data)
}

// 删除keepalived
const keepalivedDelete = (id) => {
    const path = "/api/keepalived/"+id
    return http.delete(path)
}

// 测试keepalived
const keepalivedTest = (id,data) => {
    const path = "/api/keepalived/"+id+"/test_connection"
    return http.get(path,data)
}

export default{
    keepalivedInfo,
    keepalivedUpdate,
    keepalivedAdd,
    keepalivedDelete,
    keepalivedTest
}