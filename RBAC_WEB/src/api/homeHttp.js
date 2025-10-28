import http from "./http"

// 获取域名统计
const domainInfo = () => {
    const path = "/api/home/domain"
    return http.get(path)
}

// 获取网站监控统计
const websiteInfo = () => {
    const path = "/api/home/website";
    return http.get(path);
}

// 获取端口监控统计
const portInfo = () => {
    const path = "/api/home/port";
    return http.get(path);
}

// 获取keepalived统计
const keepInfo = () => {
    const path = "/api/home/keep";
    return http.get(path);
}

// 获取内存使用情况
const memoryInfo = () => {
    const path = "/api/home/memory";
    return http.get(path);
}

// 获取cpu使用情况
const cpuInfo = () => {
    const path = "/api/home/cpu";
    return http.get(path);
}

// 获取服务器、虚拟机数量
const serverInfo = () => {
    const path = "/api/home/serverinfo";
    return http.get(path);
}

// 获取服务器使用率
const serverUsage = () => {
    const path = "/api/home/servers-usage";
    return http.get(path);
}

// 获取当日告警数量
const alarmToday = () => {
  const path = "/api/alert/statistic";
  return http.get(path);
}

// 获取当日告警数量
const celeryToday = () => {
  const path = "/api/home/log-stats";
  return http.get(path);
}

// 获取Consul实例
const consulInstance = () => {
  const path = "/api/consul-status"
  return http.get(path)
}

// 获取布局
const getLayout = () =>{
  const path ="/api/home/layout"
  return http.get(path)
}

const updateLayout = (id,data) => {
  const path = "/api/home/layout/" + id;
  return http.put(path,data);
}

export default{
    domainInfo,
    websiteInfo,
    portInfo,
    keepInfo,
    memoryInfo,
    cpuInfo,
    serverInfo,
    serverUsage,
    alarmToday,
    consulInstance,
    celeryToday,
    getLayout,
    updateLayout
}