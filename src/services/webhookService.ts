import { ThreadChannel, type ForumChannel, type NewsChannel, type TextChannel } from "discord.js";

type WebhookParent = TextChannel | ForumChannel | NewsChannel;

const getWebhookName = (threadId: string) => `GitHub_${threadId}`;

export function buildGitHubWebhookUrl(webhookId: string, webhookToken: string, threadId: string): string {
    return `https://discord.com/api/webhooks/${webhookId}/${webhookToken}/github?thread_id=${threadId}`;
}

export async function findThreadWebhook(thread: ThreadChannel) {
    const parent = thread.parent as WebhookParent;
    if (!parent) throw new Error("Thread parent not found");

    const webhooks = await parent.fetchWebhooks();
    return webhooks.find(wh => wh.name === getWebhookName(thread.id));
}

export async function createThreadWebhook(thread: ThreadChannel) {
    const parent = thread.parent as WebhookParent;
    if (!parent) throw new Error("Thread parent not found");

    const webhook = await parent.createWebhook({
        name: getWebhookName(thread.id),
        reason: `Creating webhook for GitHub integration in thread ${thread.name}`,
    });

    return webhook;
}

export async function deleteThreadWebhook(thread: ThreadChannel): Promise<boolean> {
    const webhook = await findThreadWebhook(thread);
    if (!webhook) return false;

    await webhook.delete(`Deleting webhook for GitHub integration in thread ${thread.name}`);
    return true;
}

