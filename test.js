////// REBORN



// var MojangAPI = require('mojang-api');
// MojangAPI.nameToUuid('2', function(err, res) {
//   if (err){
//       return console.log(error);}
//   else {
//       console.log(res[0].name + "? No, they're " + res[0].id + " to me.");
//   }


// const Hypixel = require('hypixel-api-reborn');
// const hypixel = new Hypixel.Client('f468d680-a259-4891-9d2b-95a66bb8fa64');
// // https://stavzdev.is-inside.me/cCMiZdoy.gif

// // getPlayer
// hypixel.getPlayer('imtooflimzy').then(player => {
//   const bedFkd2 =  player.stats.bedwars.finalKills / player.stats.bedwars.finalDeaths;
//   const roundFdk2 = Math.round(100*`${bedFkd2}`)/100;

//   console.log(` bedwars stats summary
//   Star:${player.achievements.bedwars_level}
//   Wins:${player.stats.bedwars.wins}
//   Losses:${player.stats.bedwars.losses}
//   Final K/D:${roundFdk2}
//   Finals:${player.stats.bedwars.finalKills}
//   Streak:${player.stats.bedwars.winstreak}
//   Kills:${player.stats.bedwars.kills} 
//   Deaths:${player.stats.bedwars.deaths} 
//   `);
// }).catch(e => {
//   console.error(e);
// })


///////////// FETCH


// const fetch = require("node-fetch");
// const key = "f468d680-a259-4891-9d2b-95a66bb8fa64";
// const playerUuid = "38cc71a7-3410-497d-9545-d06f8070fb23";

// fetch(`https://api.hypixel.net/player?key=${key}&uuid=${playerUuid}`)
// .then(res =>{
// if (res.ok){
//   console.log("GOOD!")
// }else{
//   console.log("bad")
// }
// })
// .then(data => console.log(player))
// .catch(error => console.log("error"))



///// NODE HYPIXEL


// Create a new HypixelClient instance.
// const { HypixelClient } = require("node-hypixel.js");
// const client = new HypixelClient("f468d680-a259-4891-9d2b-95a66bb8fa64");

// // Get player by their display name.
// client
//   .getPlayerByDisplayname("38cc71a7-3410-497d-9545-d06f8070fb23")
//   .then((player) => {
//     // Console log the player.
//     console.log(player);
//   })
//   .catch((error) => {
//     // Log the error if there is one.
//     console.log(error);
//   });

const {Hypixel} = require('hypixel-node');
const hypixel = new Hypixel("f468d680-a259-4891-9d2b-95a66bb8fa64");

// With Callbacks
hypixel.getPlayer('imtooflimzy', (error, player) => {
  if (error) 
      return console.log(error);
  
  console.log(player.stats.UHC.equippedKit)
});
