import http from "./http"

// 获取exporter
const exporterInfo = (service,vendor,account,region,group,query,params) => {
  const path = "/api/consul-list"
  params = params?params:{}
  params['service'] = service
  params['vendor'] = vendor
  params['account'] = account
  params['group'] = group
  params['region'] = region
  params['query'] = query
  return http.get(path, params)
}

// 添加exporter
const exporterAdd = (json) => {
  const path = "/api/consul-add"
  return http.put(path,json)
}

// 批量添加exporter
const exporterAddlist = (json) => {
  const path = "/api/consul-addlist"
  return http.put(path,json)
}

// 删除exporter
const exporterDel = (service_id) => {
  const path = "/api/consul-del/"+service_id
  return http.put(path)
}

// 获取查询参数
const exporterUnique = (service,params) => {
  const path = "/api/consul-unique"
  params = params?params:{}
  params['service'] = service
  return http.get(path,params)
}

// 获取实例
const consulInstance = () => {
  const path = "/api/consul-status"
  return http.get(path)
}


export default{
    exporterInfo,
    exporterAdd,
    exporterDel,
    exporterAddlist,
    exporterUnique,
    consulInstance
}