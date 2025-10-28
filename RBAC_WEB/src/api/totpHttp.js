import http from "./http"

// 获取totp
const totpInfo = () => {
    const path = "/api/totp"
    return http.get(path)
}

// 新增totp
const totpAdd = (data) => {
    const path = "/api/totp"
    return http.post(path,data)
}

// 修改totp
const totpUpdate = (id,data) => {
    const path = "/api/totp/"+id
    return http.put(path,data)
}

// 二维码
const totpImage = (qr_code_image) => {
    const path = "/api/totp/scan_qr_code"
    return http.post(path,qr_code_image)
}

// 删除 
const totpDel = (id) =>{
  const path = "/api/totp/"+id
  return http.delete(path)
}

export default{
    totpInfo,
    totpAdd,
    totpUpdate,
    totpImage,
    totpDel
}