import { REST, Routes } from 'discord.js';
import { config } from 'dotenv';

import * as createWebhook from './commands/create_webhook';
import * as seeWebhook from './commands/see_webhook';
import * as deleteWebhook from './commands/delete_webhook';
import * as recreateWebhook from './commands/recreate_webhook';

config();

const commands = [
    createWebhook.data.toJSON(),
    seeWebhook.data.toJSON(),
    deleteWebhook.data.toJSON(),
    recreateWebhook.data.toJSON(),
]

const rest = new REST().setToken(process.env.DISCORD_TOKEN!);

(async () => {
    try {
        console.log('Started refreshing application (/) commands.');

        const data: any = await rest.put(
            Routes.applicationGuildCommands(process.env.CLIENT_ID!, process.env.GUILD_ID!),
            { body: commands },
        );

        console.log(`Successfully reloaded ${data.length} application (/) commands.`);
    } catch (error) {
        console.error(error);
    }
})();