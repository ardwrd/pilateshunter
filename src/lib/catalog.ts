export const classes=[
{slug:"private",title:"Private Class",photo:"b74b74674a82e0509924",tags:["1 pax","Session","Tailored"],description:"One-to-one Pilates with an instructor, tailored to your individual goals, schedule and movement needs.",type:"Private Classes"},
{slug:"semi-private",title:"Semi Private Class",photo:"eed683becfe33637f21d",tags:["Small group","Session","Together"],description:"Train with your chosen partner or small group, with a shared goal and an arranged schedule.",type:"Semi Private Classes"},
{slug:"group",title:"Group Class",photo:"2772e11a15d517e8728c",tags:["Max 6 pax","Session","Scheduled"],description:"Join a scheduled class and enjoy Pilates together in a supportive studio environment.",type:"Group Classes"},
{slug:"balance-restore",title:"Balance & Restore",photo:"bb77d349dc83a3b30943",tags:["Program","Session","All levels"],description:"A restorative class focusing on gentle movements, stretching, and mindful breathing techniques.",type:"Programs"},
{slug:"performance",title:"Pilates Performance",photo:"61331f417c0dede90bec",tags:["Program","Session","Advanced"],description:"A focused movement program for active individuals looking to build strength and mobility.",type:"Programs"}];
export const studios=[
{slug:"kelapa-gading",name:"Kelapa Gading",area:"North Jakarta",region:"Jakarta",photo:"b74b74674a82e0509924",address:["Ruko Gading Park View, Blok ZC1 No. 18–19","Jl. Boulevard Timur, Kelapa Gading","Jakarta 14240"]},
{slug:"bsd",name:"BSD",area:"Tangerang",region:"Tangerang",photo:"eed683becfe33637f21d",address:["The Icon Business Park, Blok H","Jl. BSD Raya Barat No. 1, Sampora City","Tangerang, Banten 15345"]},
{slug:"kemang",name:"Kemang",area:"South Jakarta",region:"Jakarta",photo:"2772e11a15d517e8728c",address:["Jl. Kemang Timur No. 64, Bangka","Mampang Prapatan, South Jakarta","Jakarta 12730"]},
{slug:"menteng",name:"Menteng",area:"Central Jakarta",region:"Jakarta",photo:"61331f417c0dede90bec",address:["Jl. KH Wahid Hasyim No. 55, Gondangdia","Central Jakarta","Address to be confirmed"]},
{slug:"pakubuwono",name:"Pakubuwono",area:"South Jakarta",region:"Jakarta",photo:"bb77d349dc83a3b30943",address:["Pakubuwono Social Club, Kramat Pela","South Jakarta","Address to be confirmed"]}];
export const instructors=[["Venven","6b9a2ff490ab144f513c"],["Nesia","199130e727a6f51f7ade"],["Dina","72d5ea12c06103bb55e8"],["Eny","73c8a32f75ef46ca2230"],["PJ","057f4b77aab9335a53da"],["Rio","a04fc1676c40d38a4ea2"],["Olivi","933eb0938a51cc6c9218"],["Silvi","e5066ee7d2a3c102139a"],["Ade","1730dff4bd07b92cceaf"],["Ratna","88f9558b37da8cfe3353"],["EL","4ff4fbdd935d08b3155f"],["Julie","632f37cd046337d119ab"],["Dee","4bfd4ffa94e574f5dd2e"],["Sydney","c5f0c9e010f6dfd9341a"],["Tere","d50a6fe904e7f1c59705"],["Glori","fd106be76db60dcfd740"],["Pricil","b4cde1da1bb777390b0b"],["Metha","9b66d443dc5cfa9770e1"]].map(([name,photo])=>({name,photo,slug:name.toLowerCase()}));
export function maps(s:typeof studios[number]){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Pilates Hunter "+s.name+" "+s.address.filter(a=>!a.includes("confirmed")).join(", "))}

// SHA-256 prefixes from the corresponding original 390px mobile SVG images.
export const mobileClassPhoto:Record<string,string>={"private":"3b4d7d3b669f9a466f17","semi-private":"15c5b6f4fb6cb11067dd","group":"092045ccef6c36f8d1d3","balance-restore":"a365560eb8417d506371","performance":"73f520e4198465920f98"};

// SHA-256 prefixes from the corresponding original 390px mobile SVG images.
export const mobileStudioPhoto:Record<string,string>={"kelapa-gading":"59557ca66334f12e6891","bsd":"75ae97be0a4d192f6b78","kemang":"334bfc203eb8439e4605","menteng":"a365560eb8417d506371","pakubuwono":"73f520e4198465920f98"};

// SHA-256 prefixes from the corresponding original 390px mobile SVG images.
export const mobileInstructorPhoto:Record<string,string>={"venven":"6ce18337cb39fc7b398a","nesia":"4793326bab500104dae8","dina":"c845f7556bb83be8a5ff","eny":"95a509e97a0cfb5e0ce6","pj":"c0d3823053b076835178","rio":"390ae347b128d2b800a2","olivi":"407815595d6cd80614c0","silvi":"14c584b00fe2035a72b0","ade":"23a9cbc7125cc6ca8e9a","ratna":"d202e69cd298f468985f","el":"0a4baf6406ae7579c44f","julie":"3f84052531624e10d188","dee":"b410be6e4af8980e0655","sydney":"12bca831669c78bb3f4b","tere":"5bb7e6eb17d1c2ebacf8","glori":"a05a46fbee7546effae3","pricil":"2b4cd72e30d85913daf0","metha":"d71c85668025718fed8f"};
