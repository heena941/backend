
import {AskResult, AskResultSchema} from "./schema";
import {createChatModel} from "./lc-model";

export async function askStructured(query : string) : Promise<AskResult> {
    const {model} = createChatModel();

    const system = "You are a concise assistant. Return only the required JSON";
    const user = 
    `Summerize for a beginner:\n` +
    `"${query}"\n` +
    `Return fields: summary (short paragraph), confidence (0..1)`;

    const structured = model.withStructuredOutput(AskResultSchema);

    const result = await structured.invoke([
        {
            role : "system",
            content : system
        },
        {
            role : "user",
            content : user
        }
    ]);

    return result;
}