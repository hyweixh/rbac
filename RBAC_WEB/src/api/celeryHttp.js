import http from "./http"

// 查询celery列表
const getCeleryInfo = (search,page,size,params) => {
    const path = "/api/celery/tasks"
    params = params?params:{}
    params['search'] = search
    params['page'] = page
    params['size'] = size
    return http.get(path,params)
}

// 添加
const addCeleryTask = (data) => {
  const path = "/api/celery/tasks";
  return http.post(path,data);
}

// 修改
const updateCeleryTask = (id,data) => {
  const path = "/api/celery/tasks/"+id
  return http.put(path,data);
}

// 删除
const delCeleryTask = (id) => {
  const path = "/api/celery/tasks/"+id
  return http.delete(path);
}

// 手动执行
const triggerTask = (id) =>{
  const path = "/api/celery/tasks/"+id+"/trigger_task"
  return http.post(path)
}

//日志
const getLogInfo = (start_time,end_time,level,component,message,page,size,params) => {
  const path = "/api/celery/logs"
  params = params?params:{}
  params['start_time'] = start_time
  params['end_time'] = end_time
  params['level'] = level
  params['component'] = component
  params['message'] = message
  params['page'] = page
  params['size'] = size
  return http.get(path,params)
}

const getLogQuery = () =>{
const path = "/api/celery/logs_query"
return http.get(path)
}

export default{
  getCeleryInfo,
  addCeleryTask,
  updateCeleryTask,
  delCeleryTask,
  triggerTask,
  getLogInfo,
  getLogQuery,
}