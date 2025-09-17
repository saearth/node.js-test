// สร้าง promise

const connect = true //check connect internet
const url1="kong.dev/file1.json"
const url2="kong.dev/file2.json"
const url3="kong.dev/file3.json"

function downloading(url){
    return new Promise(function(resolve,reject){
        console.log(`กำลังโหลดไฟล์จาก ${url}`)
        setTimeout(()=>{
            if(connect){
                resolve(`โหลด ${url} เรียบร้อย`)
            }else{
                reject('เกิดข้อผิดพลาด')
            }
        },3000)
    })
}

downloading(url1).then(function(result){
    console.log(result)
    return downloading(url2)
}).then(function(result){
    console.log(result)
    return downloading(url3)
}).then(function(result){
    console.log(result)
})