// EDIT THIS FILE. img: "img/name.jpg" for a poster, video: "video/name.mp4" or a link to play.
const WHATSAPP = "256781631700";
const M = (title,type,genre,vj,rating,views,extra={}) => ({title,type,genre,vj,rating,views,year:2026,about:"Write your description here.",img:"",video:"",...extra});
const TITLES = [
 M("Spiderman brand new day","movie","Sci-Fi","VJ Junior",7.0,100,{img:"https://rojazgraphix001.github.io/roja/spiderman.jpg"}),
 M("Night Convoy","movie","Action","VJ Kato",7.7,950),
 M("River of Kings","movie","Drama","VJ Amani",8.1,720),
 M("Laugh Tax","movie","Comedy","VJ Kato",6.9,640),
 M("The Ninth Gate","movie","Horror","VJ Zed",7.2,310),
 M("Two Tickets Home","movie","Romance","VJ Amani",7.5,480),
 M("Orbit Nine","movie","Sci-Fi","VJ Zed",8.4,800),
 M("Harbour Watch","series","Action","VJ Kato",8.0,990,{episodes:8}),
 M("Small Town Secrets","series","Drama","VJ Amani",7.8,560,{episodes:6}),
 M("Flatmates","series","Comedy","VJ Zed",7.1,420,{episodes:10})
];
const CHANNELS = [{name:"ROJA TV",video:""},{name:"Sports 1",video:""},{name:"Music Box",video:""}];
const PREMIERES = [{title:"Orbit Nine",when:"Sat 2 Jan, 8:00 PM"},{title:"Night Convoy",when:"Ended"}];
const PLANS = [["Starter","UGX 5,000","7 days",["HD streaming","1 device"]],["Family","UGX 20,000","per month",["Full HD","4 devices","Live TV"]],["Gold","UGX 50,000","90 days",["6 devices","Priority support"]]];
const VJS = ["VJ Junior","VJ Icep","VJ Jingo","VJ Mark","VJ Uncle T","VJ Nelly","VJ LittleT","VJ Banks","VJ Emmy","VJ Soul"];
