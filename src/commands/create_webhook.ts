import { ChatInputCommandInteraction, SlashCommandBuilder, ThreadChannel } from "discord.js";
import { validateThreadContext } from "../utils/validator";
import { buildGitHubWebhookUrl, createThreadWebhook, findThreadWebhook } from "../services/webhookService";

export const data = new SlashCommandBuilder()
    .setName('create_webhook')
    .setDescription('Creates a webhook for GitHub integration in the current thread.');

export async function execute(interaction: ChatInputCommandInteraction) {
    if (!(await validateThreadContext(interaction))) return;
    
    const thread = interaction.channel as ThreadChannel;

    try {
        const existingWebhook = await findThreadWebhook(thread);
        if (existingWebhook) {
            await interaction.reply({ content: "A webhook already exists for this thread.", ephemeral: true });
            return;
        }

        const newWebhook = await createThreadWebhook(thread);
        const githubUrl = buildGitHubWebhookUrl(newWebhook.id, newWebhook.token, thread.id);
        const gistInfo = "https://gist.github.com/jagrosh/5b1761213e33fc5b54ec7f6379034a22";

        await interaction.reply({ content: `Webhook created successfully! Use the following URL for GitHub integration:\n${githubUrl}\n\nFor setup instructions, refer to this guide: ${gistInfo}`, ephemeral: true });
    } catch (error) {
        console.error("Error creating webhook:", error);
        await interaction.reply({ content: "An error occurred while creating the webhook. Please try again later.", ephemeral: true });
    }
}