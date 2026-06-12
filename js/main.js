"use strict";


//1.Funksiya run olundan 5 saniyə sonra konsolda bes saniye bitdi yazan bir funksiya hazırlayın

// setTimeout(() => {
//   console.log"("5 saniye bitdi");
// }, 5000);

// 2. Konsolda 100-dən aşağı geri sayım edən və 0-a çatanda geri sayım bitdi yazan bir funksiya hazırlayın
 
// function countDown() {
//     let counter=100
//     const behmen=setInterval(() => {
//         console.log(counter);
        
//         if(counter<=0){
//             console.log("geri sayim bitdi");
//             clearInterval(behmen)      
//         }
//         counter-=5
        
//     }, 1000);
// }

// countDown();

//3. 65.4345 ədədini yuvarlaqlaşdırın

//  let number = Math.round(65.4345) 
//     console.log(number);
    
// 4. 0 və 10 arasında random ədəd verən bir funksiya hazırlayın

// const a= Math.round(Math.random()) *(10-1) + 1
// console.log(a);

// 5.indiki tarixə görə İl, ay, gün göstərən funksiya hazırlayın
// function myFunc(){
//     const dt=new Date();
//     return dt.getFullYear() + ":" + dt.getMonth() + ":" + dt.getDate();
// }

// console.log(myFunc());

// 6.İndiki tarixə görə saat, dəqiqə, saniyə göstərən funksiya hazırlayın

// function myFunc(){
//     const saniye=new Date();
//     return saniye.getSeconds()
    
// }
// console.log(myFunc());


// 7.Gələn ilin bu günündə həftənin neçənci günü olacağını göstərən bir funksiya hazırlayın
// function myFunc(){

//     const bugun= new Date()
//     const il= bugun.getFullYear() + 1
//     const ay= bugun.getMonth()
//     const gun= bugun.getDate()
//     const gelecek = new Date(il, ay, gun)
//     return gelecek.getDay()
    
// }
// console.log(myFunc());

// 8.60 km/saat sürəti ilə  hərəkət edən  VAZ21-07(qara) markalı avtomobil bu gündən başlayaraq yola düşsə 2129-cu ildə neçə kilometr yol qət etmiş olar?

function myFunc(){
    const masin= new Date()
    const il= masin.getFullYear() 
    const ferq = 2129 - il
    const gun = ferq*365
    const saat=gun*24
    const km=saat*60
    return km

}
console.log(myFunc());




