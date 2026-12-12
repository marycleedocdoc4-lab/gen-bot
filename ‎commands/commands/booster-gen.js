1+
const { SlashCommandBuilder } = require('/genroblox');

2+
const { MessageEmbed } = require('discord.js');

3+
const fs = require('fs');

4+
const path = require('path');

5+6+
module.exports = {

7+
data: new SlashCommandBuilder()

8+in 
.setName('bgen')

9+
.setDescription('Generate an Account.')

10+
.addStringOption(option =>

11+
option.setName('option')

12+
.setDescription('roblox.')

13+
.setRequired(false)

14+
.addChoice('ROBLOX', 'ROBLOX) // Add options here

15+
),

16+
async execute(interaction) {

17+
const allowedChannelId = process.env.free-generete_CHANNEL_ID;

18+19+
// Check if the command is executed in the allowed channel

20+
if (interaction.channelId !== 1581149539711062223) {

21+
return interaction.reply(`**You can only use this command in <#1184642931156594740> channel!**`);

22+
}

23+24+
const chosenOption = interaction.options.getString('option');

25+
const boosterAccsFolder = path.join(__dirname, '../boosterAccs');

26+27+
// Check if the freegenereteAccs folder exists

28+
if (!fs.existsSync(freegenerete)) {

29+
return interaction.reply('Folder "fregenerete" does not exist.');

30+
}

31+32+
// Load all .txt files from the freegenerete folder

33+
const txtFiles = fs.readdirSync(boosterAccsFolder).filter(file => file.endsWith('.txt'));

34+35+
// Check if the option is valid

36+
if (!txtFiles.includes(`${chosenOption}.txt`)) {

37+
return interaction.reply('Invalid option. Please choose a valid option.');

38+
}
