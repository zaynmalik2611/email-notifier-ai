const sendNotification = async (notificationMessage) => {
  try {
    await fetch(
      `https://discord.com/api/webhooks/${process.env.DISCORD_WEBHOOK_ID}/${process.env.DISCORD_WEBHOOK_TOKEN}`,
      {
        method: "POST",
        body: JSON.stringify({
          content: notificationMessage,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log("notification sent");
  } catch (error) {
    console.log("error occured", error);
  }
};
export default sendNotification;
