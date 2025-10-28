import http from "./http"

// 获取redis连接信息
const redisInfo = () => {
    const path = "api/redis/redis"
    return http.get(path)
}

// 添加redis服务器
const redisAdd = (data) => {
  const path = "api/redis/redis"
  return http.post(path,data)
}

// 修改redis服务器
const redisUpdate = (data,uid) => {
  const path = "api/redis/redis/"+uid
  return http.put(path,data)
}

// 删除redis服务器
const redisDel = (uid) => {
  const path = "api/redis/redis/"+uid
  return http.delete(path)
}

// 查询redis
const redisQuery = (uid,key,params) => {
  const path = `api/redis/query?`
  params = params?params:{}
  params['uid'] = uid
  params['key'] = key
  return http.get(path,params)
}

// 测试连接
const redisTestConn = (uid) => {
  const path = `/api/redis/connection/`+uid
  return http.post(path)
}

export default{
    redisInfo,
    redisAdd,
    redisQuery,
    redisUpdate,
    redisDel,
    redisTestConn
}