import Ollama from "ollama";
import sendNotification from "./discordNotification.js";

const sendEmailNotifications = async (msgBody) => {
  // 1. Define the tool
  const tools = [
    {
      type: "function",
      function: {
        name: "sendNotification",
        description:
          "send notification through discord server about the leads information in the newest email",
        parameters: {
          type: "object",
          properties: {
            notificationMessage: {
              type: "string",
              description:
                "A notification message informing about the presence of leads in the email.",
            },
          },
          required: ["notificationMessage"],
        },
      },
    },
  ];

  // 2. Call the API
  const response = await Ollama.chat({
    model: "llama3.1",
    messages: [
      {
        role: "user",
        content: `Check if this email message ${msgBody} contains any information about seminars. If it does then use the sendNotification function in the tool to send notification through discord. Keep the notification message short and concise. Include a summary of the message in the email. Don't add placeholder values and describe only what is told in the seminar email and don't hallucinate.`,
      },
    ],
    tools: tools,
  });

  // 3. Handle the result

  const toolCalls = response.message.tool_calls;

  if (toolCalls) {
    console.log("toolCalls", toolCalls);
    if (toolCalls[0].function.name === "sendNotification") {
      const args = toolCalls[0].function.arguments;
      sendNotification(args.notificationMessage);
    }
  }
};

export default sendEmailNotifications;
