import { ChatInputCommandInteraction, SlashCommandBuilder, ThreadChannel } from "discord.js";
import { validateThreadContext } from "../utils/validator";
import { buildGitHubWebhookUrl, findThreadWebhook } from "../services/webhookService";

export const data = new SlashCommandBuilder()
    .setName('see_webhook')
    .setDescription('Views the details of the webhook for the current thread.');

export async function execute(interaction: ChatInputCommandInteraction) {
    if (!(await validateThreadContext(interaction))) return;

    const thread = interaction.channel as ThreadChannel;

    try {
        const webhook = await findThreadWebhook(thread);
        if (!webhook) {
            await interaction.reply({ content: "No webhook found for this thread.", ephemeral: true });
            return;
        }

        const githubUrl = buildGitHubWebhookUrl(webhook.id, webhook.token!, thread.id);
        await interaction.reply({ content: `Webhook details:\nName: ${webhook.name}\nURL: ${githubUrl}`, ephemeral: true });
    } catch (error) {
        console.error("Error fetching webhook details:", error);
        await interaction.reply({ content: "An error occurred while fetching the webhook details. Please try again later.", ephemeral: true });
    }
}