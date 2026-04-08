import type { ChatInputCommandInteraction } from "discord.js";

const TARGET_CHANNEL_ID = "1491327393997131867";

export async function validateThreadContext(interaction: ChatInputCommandInteraction): Promise<boolean> {
    const channel = interaction.channel;

    if (!channel?.isThread()) {
        await interaction.reply({ content: "This command can only be used within a thread.", ephemeral: true });
        return false;
    }

    if (channel.parentId !== TARGET_CHANNEL_ID)  {
        await interaction.reply({ content: "This command can only be used within threads under the designated channel.\nGo to <#1491327393997131867> to use this command.", ephemeral: true });
        return false;
    }

    const isOP = channel.ownerId === interaction.user.id;
    const hasManageWebhooksPermission = channel.permissionsFor(interaction.user)?.has("ManageWebhooks") ?? false;
    const hasManageThreadsPermission = channel.permissionsFor(interaction.user)?.has("ManageThreads") ?? false;

    if (!isOP && !hasManageWebhooksPermission && !hasManageThreadsPermission) {
        await interaction.reply({ content: "You don't have permission to use this command here.", ephemeral: true });
        return false;
    }

    return true;
    
}