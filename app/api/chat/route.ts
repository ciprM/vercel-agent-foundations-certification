import { chatFlow } from "@/lib/workflows/chat-flow";
import type { UIMessage } from "ai";
import { createUIMessageStreamResponse } from "ai";
import { start } from "workflow/api";
// import { createAgentUIStreamResponse } from "ai";
// import { shoppingAgent } from "@/lib/agent";

export const POST = async (req: Request) => {
  // const { messages } = await req.json();
  // return createAgentUIStreamResponse({
  //   agent: shoppingAgent,
  //   uiMessages: messages,
  // });

  const { messages }: { messages: UIMessage[] } = await req.json();
  const run = await start(chatFlow, [messages]);
  return createUIMessageStreamResponse({
    stream: run.readable,
    headers: {
      "x-workflow-run-id": run.runId,
    },
  });
};
