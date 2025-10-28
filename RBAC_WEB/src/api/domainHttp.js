import http from "./http"

// 获取domain
const domainInfo = (search,params) => {
  const path = "/api/domaincert"
  params = params?params:{}
  params['search'] = search
  return http.get(path,params)
}

// 新增domain
const domainAdd = (data) => {
    const path = "/api/domain"
    return http.post(path,data)
}

// 删除domain
const domainDelete = (id) => {
    const path = "/api/domain/"+id
    return http.delete(path)
}

// 获取domain详细信息
const domainDetailInfo = (id) => {
    const path = "/api/domaincert/"+id
    return http.get(path)
}

// 获取公共dns
const getPublicDNS = () => {
  const path = "/api/publicdns"
  return http.get(path)
}

// 添加dns
const addPublicDNS = (data) => {
  const path = "/api/publicdns"
  return http.post(path,data,)
}
// 更新
const editPublicDNS = (id,data) => {
  const path = "/api/publicdns/"+id
  return http.put(path,data)
}

const delPublicDNS = (id) => {
  const path = "/api/publicdns/"+id
  return http.delete(path)
}


// 获取自签证书
const selfCert = () => {
  const path = "/api/certificates"
  return http.get(path)
}

// 删除自签证书
const delCert = (id) => {
  const path = "/api/certificates/"+id
  return http.delete(path)
}

//下载
const downloadCert = (id) => {
  const path = "/api/certificates/"+id+"/download"
  return http.downloadFile(path)
}

//新增
const certAdd = (data)=>{
  const path = "/api/certificates"
  return http.post(path,data)
}

export default{
    domainInfo,
    domainAdd,
    domainDelete,
    domainDetailInfo,
    selfCert,
    delCert,
    downloadCert,
    certAdd,
    getPublicDNS,
    addPublicDNS,
    delPublicDNS,
    editPublicDNS
}