import { ChatInputCommandInteraction, SlashCommandBuilder, ThreadChannel } from "discord.js";
import { validateThreadContext } from "../utils/validator";
import { buildGitHubWebhookUrl, createThreadWebhook, deleteThreadWebhook } from "../services/webhookService";

export const data = new SlashCommandBuilder()
    .setName('recreate_webhook')
    .setDescription('Recreates the webhook for GitHub integration in the current thread.');

export async function execute(interaction: ChatInputCommandInteraction) {
    if (!(await validateThreadContext(interaction))) return;

    const thread = interaction.channel as ThreadChannel;

    try {
        await deleteThreadWebhook(thread);
        const newWebhook = await createThreadWebhook(thread);
        const githubUrl = buildGitHubWebhookUrl(newWebhook.id, newWebhook.token, thread.id);

        await interaction.reply({ content: `Webhook recreated successfully! Use the following URL for GitHub integration:\n${githubUrl}\nNote that the old URL is no longer valid.`, ephemeral: true });
    } catch (error) {
        console.error("Error recreating webhook:", error);
        await interaction.reply({ content: "An error occurred while recreating the webhook. Please try again later.", ephemeral: true });
    }
}