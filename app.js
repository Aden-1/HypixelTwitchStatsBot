/// <reference types="tmi.js" />
import tmi from 'tmi.js';
import dotenv from 'dotenv';
import Hypixel from 'hypixel-api-reborn';
import MojangAPI from 'mojang-api';

dotenv.config();

const normalizedUsername = (process.env.BOT_USERNAME || '').trim().toLowerCase();
const normalizedChannel = (process.env.TWITCH_CHANNEL || '').trim().toLowerCase();
const twitchToken = (process.env.TWITCH_TOKEN || '').trim();
const normalizedToken = twitchToken.startsWith('oauth:') ? twitchToken : `oauth:${twitchToken}`;
const hypixelToken = (process.env.HYPIXEL_TOKEN || '').trim();

// Hypixel API
const hypixel = new Hypixel.Client(hypixelToken);

//twitch
const options = {
  options: { debug: true },
  connection: {
    reconnect: true,
    secure: true
  },
  identity: {
    username: normalizedUsername,
    password: normalizedToken
  },
  channels: [normalizedChannel]
};

/** @type {import('tmi.js').Client} */
const client = new tmi.Client(options);


// Register our event handlers (defined below)
client.on('message', onMessageHandler);
client.on('connected', onConnectedHandler);

// Connect to Twitch once and surface auth/network errors.
client.connect().catch((error) => {
  console.error('* Twitch connection/auth failed:', error);
});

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


client.on('message', (channel, userstate, message, self) => {
	if(self) return;
	if(message.toLowerCase() === '!test') {
		client.say(channel, `@${userstate.username}, TEST`);
    }
});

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
        hypixel.getPlayer(name_to_get).then(player => {
            const bedKills = player.stats.bedwars.kills;
            client.say(channel, `@${userstate.username} ${words[1]} has killed ${bedKills} players in bedwars.`);
        });
    }
    });
    }


    if(words[0].toLowerCase() === '!bwfinals') {

        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayer(name_to_get).then(player => {
            const bedFinals = player.stats.bedwars.finalKills;
            client.say(channel, `@${userstate.username} ${words[1]} has final killed ${bedFinals} players in bedwars.`);
        });
    }
    });
    }


    if(words[0].toLowerCase() === '!bwwins') {

        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayer(name_to_get).then(player => {
            const bedWins = player.stats.bedwars.wins;
            client.say(channel, `@${userstate.username} ${words[1]} has won ${bedWins} games of bedwars.`);
        });
    }
    });
    }


    if(words[0].toLowerCase() === '!bwdeaths') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayer(name_to_get).then(player => {
            const bedDeaths = player.stats.bedwars.deaths;
            client.say(channel, `@${userstate.username} ${words[1]} has died ${bedDeaths} times bedwars.`);
        });
    }
    });
    }


    if(words[0].toLowerCase() === '!bwstreak') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayer(name_to_get).then(player => {
            const bedWinstreak = player.stats.bedwars.winstreak;
            client.say(channel, `@${userstate.username} ${words[1]} is on a ${bedWinstreak} winstreak in bedwars.`);
        });
    }
    });
    }


    if(words[0].toLowerCase() === '!bwlosses') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayer(name_to_get).then(player => {
            const bedLosses = player.stats.bedwars.losses;
            client.say(channel, `@${userstate.username} ${words[1]} has lost ${bedLosses} times in bedwars.`);
        });
    }
    });
    }


    if(words[0].toLowerCase() === '!bwstar') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayer(name_to_get).then(player => {
            var bedStar = player.stats.bedwars.level;
            if (`${bedStar}` === "undefined") {
             client.say(channel, `@${userstate.username} ${words[1]} either hasn't played on Hypixel or that ign doesn't exist.`);// not working?
            } else if (`${bedStar}` === "null") {
                client.say(channel, `@${userstate.username} ${words[1]} either hasn't played on Hypixel or that ign doesn't exist.`);
                } else {
                    client.say(channel, `@${userstate.username} ${words[1]} is star ${bedStar} in bedwars.`);
                }

        });
    }
    });
    }


    if(words[0].toLowerCase() === '!bwfkd') {
        MojangAPI.nameToUuid(words[1], function(err, res) {
            if(res.length === 0) {
                console.log("name isn't valid")
                client.say(channel, `@${userstate.username}, "${words[1]}" isn't a valid username.`);
             }else{
            var name_to_get = res[0].id;
        hypixel.getPlayer(name_to_get).then(player => {
            const bedFkd = player.stats.bedwars.finalKDRatio;
        const roundFdk = Math.round(100*`${bedFkd}`)/100;

            client.say(channel, `@${userstate.username} ${words[1]} has a ${roundFdk} final kill/deaths ratio.`);
        });
    }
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

    }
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
    }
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

    }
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
        hypixel.getPlayer(name_to_get).then(player => {
            const bridgeStats = player.stats.duels.bridge.overall;
            const brFkd = bridgeStats.KDRatio;
            const roundbrKD = Math.round(100*`${brFkd}`)/100;

            client.say(channel, `@${userstate.username} ${words[1]} Bridges stats summary
            Wins:${player.achievements.bridgeWins || bridgeStats.wins}
            Goals:${player.achievements.bridgeGoals || 0}
            Best Streak:N/A
            Current Streak:${bridgeStats.winstreak}
            Kills:${bridgeStats.kills}
            Deaths:${bridgeStats.deaths}
            K/D:${roundbrKD}
            
            `);
        });
    }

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
            hypixel.getPlayer(name_to_get).then(player => {
                const swStatFull = player.stats.skywars;
                //kd
                const swFkd =  swStatFull.kills / swStatFull.deaths;
                const roundSWFdk = Math.round(100*`${swFkd}`)/100;
                //wl
                const swWL =  swStatFull.wins / swStatFull.losses;
                const roundSWWl = Math.round(100*`${swWL}`)/100;
                const swLevelRounded = Math.round(100*`${swStatFull.level}`)/100;

                client.say(channel, `@${userstate.username} ${words[1]} skywars stats summary
                Level:${swLevelRounded}
                Wins:${swStatFull.wins}
                Losses:${swStatFull.losses}
                W/L:${roundSWWl}
                Streak:${swStatFull.winstreak}
                Kills:${swStatFull.kills} 
                Deaths:${swStatFull.deaths} 
                K/D:${roundSWFdk}
                
                `);
            });
        }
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
            hypixel.getPlayer(name_to_get).then(player => {
                const hungerStatFull = player.stats.blitzsg;
                const hungerKD =  hungerStatFull.kills / hungerStatFull.deaths;
                const roundhungerKD = Math.round(100*`${hungerKD}`)/100;


                client.say(channel, `@${userstate.username} ${words[1]} Blitz stats summary
                Wins:${hungerStatFull.winsSolo}
                Kills:${hungerStatFull.kills} 
                Deaths:${hungerStatFull.deaths} 
                K/D:${roundhungerKD}

                `);
            });
        }
        });
        }

});