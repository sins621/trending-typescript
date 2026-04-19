import { createAnthropic } from "@ai-sdk/anthropic";
import { generateText, Output } from "ai";
import z from "zod";

const response = await fetch(
  "https://api.ossinsight.io/v1/trends/repos/?period=past_week&language=All",
  {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  },
);

if (!response.ok) {
  throw new Error(`Request failed: ${response.status}`);
}

const data = await response.json();

const PROMPT = `
Take the following list of trending repos and filter out anything AI related and
give them back to me in a readable format that I can peruse while having my morning
coffee.

Repositories: ${JSON.stringify(data.data.rows)}

The output should be plain text as my terminal won't render .md format
`;

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const { text } = await generateText({
  model: anthropic("claude-haiku-4-5"),
  // output: Output.object({
  //   schema: z
  //     .object({
  //       title: z.string().min(1).describe("The Repository Title"),
  //       description: z.string().describe("The Repository Description"),
  //       url: z.url().describe("The repository URL"),
  //     })
  //     .array(),
  // }),
  prompt: PROMPT,
});

console.log(text);
