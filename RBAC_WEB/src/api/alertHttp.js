import http from "./http"

// 获取alarm
const alarmInfo = () => {
    const path = "/api/alert"
    return http.get(path)
}

// 获取历史记录
const alarmHisInfo = (search,alert_status,alert_source,page,size,params) => {
    const path = `/api/alert_records`
    params = params?params:{}
    params['search'] = search
    params['alert_status'] = alert_status
    params['alert_source'] = alert_source
    params['page'] = page
    params['size'] = size
    return http.get(path, params)
}

// 修改alarm
const alarmUpdate = (id,data) => {
    const path = "/api/alert/"+id
    return http.put(path,data)
}

// 新增alarm
const alarmAdd = (data) => {
    const path = "/api/alert"
    return http.post(path,data)
}

// 删除alarm
const alarmDelete = (id) => {
    const path = "/api/alert/"+id
    return http.delete(path)
}

// 测试alarm
const alarmTest = (id,data) => {
    const path = "/api/alert/"+id+"/test_alert"
    return http.post(path,data)
}

// 告警源
const alertSource = () =>{
  const path = "/api/alert/source"
  return http.get(path)
}

// 告警状态
const alertStatus = () =>{
  const path = "/api/alert/status"
  return http.get(path)
}

// 告警统计
const alertStatistic = () =>{
  const path = "/api/alert/statistic"
  return http.get(path)
}

export default{
    alarmInfo,
    alarmHisInfo,
    alarmUpdate,
    alarmAdd,
    alarmDelete,
    alarmTest,
    alertSource,
    alertStatus,
    alertStatistic
}