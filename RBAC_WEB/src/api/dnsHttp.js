import http from './http';

// 获取dns Zone
const dnsZoneInfo = (search,page,size,params) => {
  const path = '/api/zones';
  params = params?params:{}
  params['search'] = search
  params['page'] = page
  params['size'] = size
  return http.get(path,params);
};

// 添加dns Zone
const dnsZoneAdd = (data) => {
  const path = '/api/zones';
  return http.post(path, data);
};

// 修改dns Zone
const dnsZoneUpdate = (id, data) => {
  const path = '/api/zones/' + id;
  return http.put(path, data);
};

// 删除dns Zone
const dnsZoneDelete = (id) => {
  const path = '/api/zones/' + id;
  return http.delete(path);
};

// 获取dns records
const dnsRecordsInfo = (search,page,size,params) => {
  const path = '/api/records';
  params = params?params:{}
  params['search'] = search
  params['page'] = page
  params['size'] = size
  return http.get(path,params);
};


// 添加dns records
const dnsRecordsAdd = (data) => {
  const path = '/api/records';
  return http.post(path, data);
};

// 修改dns records
const dnsRecordsUpdate = (id, data) => {
  const path = '/api/records/' + id;
  return http.put(path, data);
};

// 删除dns records
const dnsRecordsDelete = (id) => {
  const path = '/api/records/' + id;
  return http.delete(path);
};

// dns服务整体概况
const dnsSummary = (start,end,source_type,params) => {
  const path = '/api/dns/summary';
  params = params?params:{}
  params['start'] = start
  params['end'] = end
  params['source_type'] = source_type
  return http.get(path,params);
};
// dns监控
const dnsSeries = (start,end,source_type,params) => {
  const path = '/api/dns/series';
  params = params?params:{}
  params['start'] = start
  params['end'] = end
  params['source_type'] = source_type
  return http.get(path,params);
};
// dns监控
const dnsTop = (start,end,type,source_type,params) => {
  const path = '/api/dns/top';
  params = params?params:{}
  params['start'] = start
  params['end'] = end
  params['type'] = type
  params['source_type'] = source_type
  return http.get(path,params);
};

export default {
  dnsZoneInfo,
  dnsZoneAdd,
  dnsZoneUpdate,
  dnsZoneDelete,
  dnsRecordsInfo,
  dnsRecordsAdd,
  dnsRecordsUpdate,
  dnsRecordsDelete,
  dnsSummary,
  dnsSeries,
  dnsTop
};
