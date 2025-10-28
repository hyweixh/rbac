import http from "./http"

// 手动同步iotdb
const startIotdb = () => {
  const path = "/api/start-iotdb"
  return http.post(path)
}

// 手动同步mysql
const startMysql = () => {
  const path = "/api/start-mysql"
  return http.post(path)
}

// 任务
const getIotdbTask = () => {
  const path = "/api/iotdb_task"
  return http.get(path)
}

// 任务明细
const getIotdbProgress = (task_id) => {
  const path = "/api/iotdb-progress/"+task_id
  return http.get(path)
}

// 步骤
const getSteps = (step_type,params) => {
  const path = "/api/steps"
  params = params?params:{}
  params['step_type'] = step_type
  return http.get(path, params)
}

export default{
  startIotdb,
  getIotdbTask,
  getIotdbProgress,
  getSteps,
  startMysql
}