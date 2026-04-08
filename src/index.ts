import { Client, Collection, Events, GatewayIntentBits } from 'discord.js';
import { config } from 'dotenv';

import * as createWebhook from './commands/create_webhook';
import * as seeWebhook from './commands/see_webhook';
import * as deleteWebhook from './commands/delete_webhook';
import * as recreateWebhook from './commands/recreate_webhook';

config();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const commands = new Collection<string, any>();
commands.set(createWebhook.data.name, createWebhook);
commands.set(seeWebhook.data.name, seeWebhook);
commands.set(deleteWebhook.data.name, deleteWebhook);
commands.set(recreateWebhook.data.name, recreateWebhook);

client.once(Events.ClientReady, readyClient => {
    console.log(`Logged in as ${readyClient.user.tag}!`);
});

client.on(Events.InteractionCreate, async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = commands.get(interaction.commandName);

    if (!command) {
        console.error(`No command found for ${interaction.commandName}`);
        return;
    }

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(`Error executing command ${interaction.commandName}:`, error);
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ content: "An error occurred while executing the command. Please try again later.", ephemeral: true });
        } else {
            await interaction.reply({ content: "An error occurred while executing the command. Please try again later.", ephemeral: true });
        }
    }
})

client.login(process.env.DISCORD_TOKEN);