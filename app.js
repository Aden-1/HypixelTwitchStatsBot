import tmi, { Client } from 'tmi.js';
import {BOT_USERNAME, OAUTH_TOKEN, CHANNEL_NAME } from './constants';
// poss new
const Hypixel = require('hypixel-api-reborn');
const hypixel = new Hypixel.Client('f468d680-a259-4891-9d2b-95a66bb8fa64');
const MojangAPI = require('mojang-api');
// poss old
// const hypixel = require("hypixel-api-nodejs");
// const key = 'f468d680-a259-4891-9d2b-95a66bb8fa64';
//
const fs = require('fs');


// 0


//twitch
const options ={
    options: { debug: true },
	connection: {
		reconnect: true,
		secure: true
	},
	identity: {
		username: BOT_USERNAME,
		password: OAUTH_TOKEN
	},
	channels: [ CHANNEL_NAME ]
}

const client = new tmi.Client(options);


// Register our event handlers (defined below)
client.on('message', onMessageHandler);
client.on('connected', onConnectedHandler);

// Connect to Twitch:
client.connect();

// Called every time a message comes in
function onMessageHandler (target, context, msg, self) {
  if (self) { return; } // Ignore messages from the bot

  // Remove whitespace from chat message
  const commandName = msg.trim();

  // If the command is known, let's execute it
  if (commandName === '!dice') {
    const num = rollDice();
    client.say(target, `@${context.username} You rolled a ${num}`);
    console.log(`* Executed ${commandName} command`);
  } else {
    console.log(`* Unknown command ${commandName}`);
  }
}

// Function called when the "dice" command is issued
function rollDice () {
  const sides = 6;
  return Math.floor(Math.random() * sides) + 1;
}
// Called every time the bot connects to Twitch chat
function onConnectedHandler (addr, port) {
  console.log(`* Connected to ${addr}:${port}`);
}



// client.connect().catch(console.error);


// client.on('message', (channel, userstate, message, self) => {
// 	if(self) return;
// 	if(message.toLowerCase() === '!test') {
// 		client.say(channel, `@${userstate.username}, TEST`);
//     }
// });

// Deped
// hypixel.getPlayerByUuid(key, 'imtooflimzy').then(player => {    //Retrieve JavaScript Object from request
//     const lastloginDate = player.player.lastLogin;   //Get player's last connection on the server
//     const dateL = new Date(lastloginDate);   //Milliseconds to date
//     client.on('message', (channel, userstate, message, self) => {
//         if(self) return;
//         if(message.toLowerCase() === '!time') {
//             client.say(channel, `${dateL}`);
//         }

//     });
// });

client.on('message', (channel, userstate, message, self) => {
	if(self) return;
	if(message.toLowerCase() === '!ip') {
		client.say(channel, `@${userstate.username}, Click here for IP. https://t.ly/P6hZ`);
    }
});

//bw stats

client.on('message', (channel, userstate, message, self) => {
    if(self) return;


    var words = message.split(' ');
        
    //-----------    BedWars    -----------    
    if(words[0].toLowerCase() === '!bwkills') {

        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
            const bedKills = player.player.stats.Bedwars.kills_bedwars;  
            client.say(channel, `@${userstate.username} ${words[1]} has killed ${bedKills} players in bedwars.`);
        });
    };
    });
    }


    if(words[0].toLowerCase() === '!bwfinals') {

        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
            const bedFinals = player.player.stats.Bedwars.final_kills_bedwars;  
            client.say(channel, `@${userstate.username} ${words[1]} has final killed ${bedFinals} players in bedwars.`);
        });
    };
    });
    }


    if(words[0].toLowerCase() === '!bwwins') {
        
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
            const bedWins = player.player.stats.Bedwars.wins_bedwars;  
            client.say(channel, `@${userstate.username} ${words[1]} has won ${bedWins} games of bedwars.`);
        });
    };
    });
    }


    if(words[0].toLowerCase() === '!bwdeaths') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
            const bedDeaths = player.player.stats.Bedwars.deaths_bedwars;  
            client.say(channel, `@${userstate.username} ${words[1]} has died ${bedDeaths} times bedwars.`);
        });
    };
    });
    }


    if(words[0].toLowerCase() === '!bwstreak') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
            const bedWinstreak = player.player.stats.Bedwars.winstreak;  
            client.say(channel, `@${userstate.username} ${words[1]} is on a ${bedWinstreak} winstreak in bedwars.`);
        });
    };
    });
    }


    if(words[0].toLowerCase() === '!bwlosses') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
            const bedLosses = player.player.stats.Bedwars.losses_bedwars;  
            client.say(channel, `@${userstate.username} ${words[1]} has lost ${bedLosses} times in bedwars.`);
        });
    };
    });
    }


    if(words[0].toLowerCase() === '!bwstar') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
            var bedStar = player.player.achievements.bedwars_level;  
            if (`${bedStar}` === "undefined") {
             client.say(channel, `@${userstate.username} ${words[1]} either hasn't played on Hypixel or that ign doesn't exist.`);// not working?
            } else if (`${bedStar}` === "null") {
                client.say(channel, `@${userstate.username} ${words[1]} either hasn't played on Hypixel or that ign doesn't exist.`);
                } else {
                    client.say(channel, `@${userstate.username} ${words[1]} is star ${bedStar} in bedwars.`);
                }
                
        });
    };
    });
    }


    if(words[0].toLowerCase() === '!bwfkd') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
            const bedStats = player.player.stats.Bedwars;
            const bedFkd =  bedStats.final_kills_bedwars / bedStats.final_deaths_bedwars;
        const roundFdk = Math.round(100*`${bedFkd}`)/100;

            client.say(channel, `@${userstate.username} ${words[1]} has a ${roundFdk} final kill/deaths ratio.`);
        });
    };
    });
    }


    if(message.toLowerCase() === '!bw') {
		client.say(channel, `@${userstate.username} usecase !bw[stat type] [MC IGN] remove the brackets.`);
    }
    if(message.toLowerCase() === '!stats') {
		client.say(channel, `@${userstate.username} usecase ![gamemode]stats [username] remove the brackets. see !gamemodes.`);
    }
    if(message.toLowerCase() === '!gamemodes') {
		client.say(channel, `@${userstate.username} supported gamemodes BW, SW, UHC, sUHC, BR, BL more coming soon.`);
    }

/////////////////////////////////////// STATS ///////////////////////////////////////

    if(words[0].toLowerCase() === "!bwstats"||words[0].toLowerCase() === "!bw") {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid");
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{

            var name_to_get = res[0].id;

            hypixel.getPlayer(name_to_get).then(player => {
                const bedFkd2 =  player.stats.bedwars.finalKills / player.stats.bedwars.finalDeaths;
                const roundFdk2 = Math.round(100*`${bedFkd2}`)/100;
              
                client.say(channel, `@${userstate.username} ${words[1]} bedwars stats summary
                Star:${player.stats.bedwars.level}
                Wins:${player.stats.bedwars.wins}
                Losses:${player.stats.bedwars.losses}
                Final K/D:${roundFdk2}
                Finals:${player.stats.bedwars.finalKills}
                Streak:${player.stats.bedwars.winstreak}
                Kills:${player.stats.bedwars.kills} 
                Deaths:${player.stats.bedwars.deaths} 
                `);
              }).catch(e => {
                console.error(e);
                client.say(channel, `@${userstate.username} That user doesn't have stats available.`);
              });
              

        // hypixel.getPlayerByUuid(key, name_to_get).then(player => {   


        //         const bedStatFull = player.player;  
        //         const bedFkd2 =  bedStatFull.stats.Bedwars.final_kills_bedwars / bedStatFull.stats.Bedwars.final_deaths_bedwars;
        //         const roundFdk2 = Math.round(100*`${bedFkd2}`)/100;

        //         client.say(channel, `@${userstate.username} ${words[1]} bedwars stats summary
        //         Star:${bedStatFull.achievements.bedwars_level}
        //         Wins:${bedStatFull.stats.Bedwars.wins_bedwars}
        //         Losses:${bedStatFull.stats.Bedwars.losses_bedwars}
        //         Final K/D:${roundFdk2}
        //         Finals:${bedStatFull.stats.Bedwars.final_kills_bedwars}
        //         Streak:${bedStatFull.stats.Bedwars.winstreak}
        //         Kills:${bedStatFull.stats.Bedwars.kills_bedwars} 
        //         Deaths:${bedStatFull.stats.Bedwars.deaths_bedwars} 
        //         `);

        // });
 
    };
    });
    }


    //-----------    UHC    -----------    
    if(words[0].toLowerCase() === "!uhcstats"||words[0].toLowerCase() === "!uhc") {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid");
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{

            var name_to_get = res[0].id;
            hypixel.getPlayer(name_to_get).then(player => {
                const UHCKd =  player.stats.uhc.kills / player.stats.uhc.deaths;
                const roundKdUHC = Math.round(100*`${UHCKd}`)/100;
              
                client.say(channel, `@${userstate.username} ${words[1]} UHC stats summary
                Wins:${player.stats.uhc.wins}
                Kills:${player.stats.uhc.kills}
                Deaths:${player.stats.uhc.deaths}
                K/D:${roundKdUHC}
                Coins:${player.stats.uhc.coins}
                Score:${player.stats.uhc.score}
                `);
              }).catch(e => {
                console.error(e);
                client.say(channel, `@${userstate.username} That user doesn't have stats available.`);
              });

        // hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
        //     const UHCStatFull = player.player;
        //     const UHCKd =  UHCStatFull.stats.UHC.kills / UHCStatFull.stats.UHC.deaths;
        //     const roundKdUHC = Math.round(100*`${UHCKd}`)/100;


        //     client.say(channel, `@${userstate.username} ${words[1]} UHC stats summary
        //     Wins:${UHCStatFull.achievements.uhc_champion}
        //     Kills:${UHCStatFull.stats.UHC.kills}
        //     Deaths:${UHCStatFull.stats.UHC.deaths}
        //     K/D:${roundKdUHC}
        //     Coins:${UHCStatFull.stats.UHC.coins}
        //     Score:${UHCStatFull.stats.UHC.score}
        //     Kit:${UHCStatFull.stats.UHC.equippedKit}
            
        //     `);
        // });
    };
    });
    }


    //-----------    SpeedUHC    -----------    
    if(words[0].toLowerCase() === '!suhcstats'||words[0].toLowerCase() === "!suhc") {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid");
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;



            hypixel.getPlayer(name_to_get).then(player => {
            const sUHCKd =  player.stats.speeduhc.kills / player.stats.speeduhc.deaths;
            const roundKdsUHC = Math.round(100*`${sUHCKd}`)/100;
              
                client.say(channel, `@${userstate.username} ${words[1]} speedUHC stats summary
                Kills:${player.stats.speeduhc.kills}
                Deaths:${player.stats.speeduhc.deaths}
                K/D:${roundKdsUHC}
                Coins:${player.stats.speeduhc.coins}
                Score:${player.stats.speeduhc.score}
                Killsteak:${player.stats.speeduhc.killstreak}
                Quits:${player.stats.speeduhc.quits}
                `);
              }).catch(e => {
                console.error(e);
                client.say(channel, `@${userstate.username} That user doesn't have stats available.`);
              });
              
        // hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
        //     const sUHCStatFull = player.player;
        //     const sUHCKd =  sUHCStatFull.stats.SpeedUHC.kills / sUHCStatFull.stats.SpeedUHC.deaths;
        //     const roundKdsUHC = Math.round(100*`${sUHCKd}`)/100;


        //     client.say(channel, `@${userstate.username} ${words[1]} speedUHC stats summary
        //     Kills:${sUHCStatFull.stats.SpeedUHC.kills}
        //     Deaths:${sUHCStatFull.stats.SpeedUHC.deaths}
        //     K/D:${roundKdsUHC}
        //     Coins:${sUHCStatFull.stats.SpeedUHC.coins}
        //     Score:${sUHCStatFull.stats.SpeedUHC.score}
        //     Killsteak:${sUHCStatFull.stats.SpeedUHC.killstreak}
        //     Quits:${sUHCStatFull.stats.SpeedUHC.quits}
            
        //     `);
        // });
    };
    });
    }


    //-----------    Bridges    -----------    
    if(words[0].toLowerCase() === '!brstats'||words[0].toLowerCase() === "!br") {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid");
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
            const brStatFull = player.player;  
            const brFkd =  brStatFull.stats.Duels.bridge_kills / brStatFull.stats.Duels.bridge_deaths;
            const roundbrKD = Math.round(100*`${brFkd}`)/100;

            client.say(channel, `@${userstate.username} ${words[1]} Bridges stats summary
            Wins:${brStatFull.achievements.bridge_wins}
            Goals:${brStatFull.achievements.bridge_goals}
            Best Streak:${brStatFull.stats.Duels.best_bridge_winstreak}
            Current Streak:${brStatFull.stats.Duels.current_bridge_winstreak}
            Kills:${brStatFull.stats.Duels.bridge_kills}
            Deaths:${brStatFull.stats.Duels.bridge_deaths}
            K/D:${roundbrKD}
            
            `);
        });
    };

    });
    }


        //-----------    SkyWars    -----------    
        if(words[0].toLowerCase() === '!swstats'||words[0].toLowerCase() === "!sw") {
            MojangAPI.nameToUuid(words[1], function(err, res) {
                if(res.length === 0) {
                    console.log("name isn't valid");
                    client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
                 }else{

                var name_to_get = res[0].id;
            hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
                const swStatFull = player.player;  
                //kd
                const swFkd =  swStatFull.stats.SkyWars.kills / swStatFull.stats.SkyWars.deaths;
                const roundSWFdk = Math.round(100*`${swFkd}`)/100;
                //wl
                const swWL =  swStatFull.stats.SkyWars.wins / swStatFull.stats.SkyWars.losses;
                const roundSWWl = Math.round(100*`${swWL}`)/100;

                const xp = swStatFull.stats.SkyWars.skywars_experience;
                let i = 0;

                var xps = [0, 20, 70, 150, 250, 500, 1000, 2000, 3500, 6000, 10000, 15000];
                let exactLevel = 0
                if (xp >= 15000) {
                    exactLevel = (xp - 15000) / 10000 + 12;
                    // Calculate the exactLevel for players whose level is 12 or above.
                } else {
                for (i = 0; i < xps.length; i++) {
                // Loop through the xps array and determine the integer value of the player's level.
                    if (xp < xps[i]) {
                        exactLevel = i + (xp - xps[i-1]) / (xps[i] - xps[i-1]);
                        break;
                        // If xp < xps[i], the integer value of level is found. Hence, calculate the exactLevel and stop the loop.
                        }
                    }
                }
    
                const swLevelRounded = Math.round(100*`${exactLevel}`)/100;

                client.say(channel, `@${userstate.username} ${words[1]} skywars stats summary
                Level:${swLevelRounded}
                Wins:${swStatFull.stats.SkyWars.wins}
                Losses:${swStatFull.stats.SkyWars.losses}
                W/L:${roundSWWl}
                Streak:${swStatFull.stats.SkyWars.win_streak}
                Kills:${swStatFull.stats.SkyWars.kills} 
                Deaths:${swStatFull.stats.SkyWars.deaths} 
                K/D:${roundSWFdk}
                
                `);
            });
        };
        });  
    }


        //-----------    Blitz    -----------    
        if(words[0].toLowerCase() === '!blstats'||words[0].toLowerCase() === "!bl") {
            MojangAPI.nameToUuid(words[1], function(err, res) {
                if(res.length === 0) {
                    console.log("name isn't valid");
                    client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
                 }else{
                var name_to_get = res[0].id;
            hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
                const hungerStatFull = player.player;  
                const hungerKD =  hungerStatFull.stats.HungerGames.kills / hungerStatFull.stats.HungerGames.deaths;
                const roundhungerKD = Math.round(100*`${hungerKD}`)/100;
    
    
                client.say(channel, `@${userstate.username} ${words[1]} Blitz stats summary
                Wins:${hungerStatFull.stats.HungerGames.wins}
                Kills:${hungerStatFull.stats.HungerGames.kills} 
                Deaths:${hungerStatFull.stats.HungerGames.deaths} 
                K/D:${roundhungerKD}

                `);
            });
        };
        });
        }
        

        // //-----------    Social    -----------    
        // if(words[0].toLowerCase() === '!socials') {
        //     hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
        //         const player_player = player.player;  
    
        //         if(player.player === null){
        //             client.say(channel, `@${userstate.username} ${words[1]} Is not a valid username this username or has never logged in.`
        //         )}else if(player_player.socialMedia === undefined){
        //                client.say(channel, `@${userstate.username} ${words[1]} Has not linked any socials to Hypixel.`
        //                 )}else{
        //                     client.say(channel, `@${userstate.username} ${words[1]} socials
        //                     Youtube: ${player_player.socialMedia.links.YOUTUBE}
        //                     Twitch: ${player_player.socialMedia.links.TWITCH} 
        //                     Discord: ${player_player.socialMedia.links.DISCORD} 
        //                     `
        //                 )};
        //     });
            //    });
        // }
    
});

// if(words[0].toLowerCase() === '!socials') {
//     
//     hypixel.getPlayerByUuid(key, name_to_get).then(player => {   
//         const player_player = player.player;  


//         client.say(channel, `@${userstate.username} ${name_to_get} socials
//         Youtube:${player_player.socialMedia.links.YOUTUBE}
//         Twitch:${player_player.socialMedia.links.TWITCH} 
//         Discord:${player_player.socialMedia.links.DISCORD} 

//         `);
//     });
// }


// kind of annoying

/*
client.on('message', (channel, userstate, message, self) => {
	if(self) return;
	if(message.toLowerCase() === 'lul') {
		client.say(channel, ` LUL`);
    }
	if(message.toLowerCase() === '!race') {
		client.say(channel, `!race`);
    }
	if(message.toLowerCase() === '!boost') {
		client.say(channel, `!boost`);
    }
});
*/

//color voter + Debuger


// //  && userstate.username === 'adengamestv'|| 'beginbot' || 'beginbotbot'
// var switchDebug =  false;
// var delayerDebug = false;


// client.on('message', (channel, userstate, message, self) => {
//     if(self) return;

//     function autoDisable(){
//         client.say(channel, `@${userstate.username} Debug mode has been automaticly disabled.`)
//         switchDebug = false;
//         delayerDebug = false;
//     }

    
//     if((userstate.username == "adengamestv") || (userstate.username == "beginbot") || (userstate.username == "beginbot") || (userstate.username == "adengamesbot")){
//         if(message.toLowerCase() === '!!debug'){
//             if(delayerDebug === false){
//             console.log(switchDebug);
//             switchDebug = !switchDebug;
//             delayerDebug = true;
//             client.say(channel, `Debug mode has been set to ${switchDebug} for 1 hour.`)
//             console.log(switchDebug);
//             setTimeout(autoDisable, 3600000);
//             } else return;
//         }else return;
//     }
// });



/////////VOOOOOOOOOOOOOOOOOOOOOOOOOOTTTTTTTTTTTTTTTTTTTTTTEEEEEEEEEEEEEEEEEEEEESSSSSSSSSSSSSSSSSS
// client.on('message', (channel, userstate, message, self) => {
// if(self) return;
//     if(switchDebug === false) {
//     if(message.toLowerCase() === '!color base16-icy'){
//         client.say(channel, `!color base16-circus`);
//         client.say(channel, '!color base16-icy')
//         console.log(switchDebug);
//     }
// }
// });

// client.on('message', (channel, userstate, message, self) => {
// if(self) return;
//     if(message.toLowerCase() === '!state'){
//         client.say(channel, `${switchDebug}`);
//     }
// });

//         if(switchDebug === true) {
//             client.say(channel, `@${userstate.username} You have disabled annoying "features" have fun coding!`)
//             console.log(switchDebug);
//         }
//         else if (switchDebug === false){
//             console.log(switchDebug);
//             client.say(channel, `@${userstate.username} Welcome Back!`)

//             if(message === '!color base16-icy'){
//                 client.say(channel, `!color base16-circus`);
//                 console.log(switchDebug);
//         }

// }else return;



// replicate
client.on('message', (channel, userstate, message, self) => {
    if(self) return;
    if(userstate.username === 'adengamestv'){

    var words = message.split(' ');
    if(words[0].toLowerCase() === '!replicate') {
        client.say(channel, message.replace('!replicate ',''));
        return;
    };
    
}else return;
});

// client.on('message', (channel, userstate, message, self)=> {
//     if(self) return;

//     if(message.toLowerCase() === !addme){
//         client.say(channel, `@${userstate.username} The bot has been added to your chat!`);
//         const usernameToAdd = userstate.username;
//         const userToAdd = JSON.stringify(usernameToAdd, null, 2);
//         fs.writeFile('users.JSON', userToAdd);

//     }


//     fs.watchFile('users.JSON', newUser);
// });