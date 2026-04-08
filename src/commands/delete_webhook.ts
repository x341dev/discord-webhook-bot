import { ChatInputCommandInteraction, SlashCommandBuilder, ThreadChannel } from "discord.js";
import { validateThreadContext } from "../utils/validator";
import { deleteThreadWebhook } from "../services/webhookService";

export const data = new SlashCommandBuilder()
    .setName('delete_webhook')
    .setDescription('Deletes the webhook for GitHub integration in the current thread.');

export async function execute(interaction: ChatInputCommandInteraction) {
    if (!(await validateThreadContext(interaction))) return;
    
    const thread = interaction.channel as ThreadChannel;

    try {
        const deleted = await deleteThreadWebhook(thread);
        if (deleted) {
            await interaction.reply({ content: "Webhook deleted successfully.", ephemeral: true });
        } else {
            await interaction.reply({ content: "No webhook found for this thread.", ephemeral: true });
        }
    } catch (error) {
        console.error("Error deleting webhook:", error);
        await interaction.reply({ content: "An error occurred while deleting the webhook. Please try again later.", ephemeral: true });
    }
}