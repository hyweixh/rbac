import http from "./http"

// mysql连接信息
const mysqlCon = () => {
  const path = "/api/mysql"
  return http.get(path)
}

const addMysql = (data) => {
  const path = "/api/mysql"
  return http.post(path,data)
}

const updateMysql = (data,id) => {
  const path = "/api/mysql/"+id
  return http.put(path,data)
}

//测试连接
const testconnection = (id) => {
  const path = "/api/test-connection/"+id
  return http.get(path)
}

const delMysql = (id) => {
  const path = "/api/mysql/"+id
  return http.delete(path)
}

const mysqlSlowSQL = (id,page,size,start_time,end_time,min_query_time,params) => {
  const path = "/api/show_log/"+id
  params = params?params:{}
  params['page'] = page
  params['size'] = size
  params['start_time'] = start_time
  params['end_time'] = end_time
  params['min_query_time'] = min_query_time
  return http.get(path,params)
}


export default{
  mysqlCon,
  mysqlSlowSQL,
  addMysql,
  updateMysql,
  delMysql,
  testconnection
}