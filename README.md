# tokens-estimate

Fast token count estimate for LLM prompts without tokenizer files, plus truncate and chunk helpers. Zero dependencies.

Zero dependencies. ESM, with TypeScript types. Node 18+.

```sh
npm install tokens-estimate
```

## Usage

```js
import estimate, { fits, truncate, chunk } from "tokens-estimate";

estimate("Hello world", { model: "gpt-4o" });   // about 3
fits(prompt, 8000);                              // true or false
truncate(longText, 1000);                        // cut to about 1000 tokens, adds "…"
chunk(document, 500);                            // split on paragraphs into pieces under 500 tokens
```

It is an estimate (usually within 10 to 15 percent), good for budgeting and truncating. For exact billing counts use the provider's tokenizer.

## License

MIT, by Ahmad Hassan Khan (Hassan AI Labs).
