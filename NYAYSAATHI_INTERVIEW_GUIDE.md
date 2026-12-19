# NyaySaathi — AI Intern Interview Guide

Use this as a study guide, not as a script to recite word for word. Explain the project in your own voice, and be accurate about what is implemented and what still needs work.

## 1. A short introduction

> NyaySaathi is a mobile-first legal information and complaint-guidance web app for people in India. It helps users find simple information about everyday and work-related rights, choose a complaint path, find relevant helplines or portals, and prepare a complaint-letter draft. The interface supports English, Hindi, and Marathi. I built the MVP from a product and technical specification in `space.md`, using React and TypeScript. The chat provides source-linked answers from the app’s guides for common issues, and has a guarded server-side generation path for reviewed content.

If they ask about the chatbot’s current readiness, add:

> The chat can answer common catalog questions from the app’s own guides without an API call and links to the matching guide. Those entries are still marked unverified, so each answer warns users to confirm current rules and deadlines. The server-side AI path continues to exclude unverified entries; legal review and approved content are required before it can generate legal answers.

## 2. The problem and the solution

Legal information can be hard to find, full of jargon, and spread across many sites. A person may not know what to do first, which authority to contact, or what documents to keep. NyaySaathi turns information into small, practical steps in a language the user selects.

The main areas are:

- **Everyday Rights:** guides organized by places such as a police station, hospital, bank, petrol pump, government office, and transport.
- **Work Rights:** information organized by profession.
- **How to Complain:** a guided flow from an issue to a suggested action plan, contacts, documents, escalation steps, and—where available—a letter draft.
- **Money and Safety:** short educational articles.
- **Emergency Help:** call links and public-service resources.
- **Search and AI Assistant:** search across the guides and ask a question about the app’s content.
- **Accessibility and safety features:** three languages, read-aloud, adjustable text size, a safety mode, quick exit, and offline support for core app content.

The app gives general information. It is not a lawyer, does not file cases, and does not promise a legal outcome.

## 3. How the project is built

### Front end

- **React 18 + TypeScript + Vite** build the web application.
- **React Router** handles pages and complaint-result routes.
- **React Context** holds language, profile, and app-wide state.
- **CSS** styles the mobile-first interface; **Lucide React** supplies icons.
- **Fuse.js** powers fuzzy search, with extra synonyms from the project data.
- **jsPDF** creates letter PDFs in the browser.
- **vite-plugin-pwa** provides the installable Progressive Web App setup.

### Back end for chat

- The browser sends chat requests to a **Supabase Edge Function** at `supabase/functions/chat/index.ts`.
- The function gathers relevant app content and calls the **OpenAI Chat Completions API**.
- The OpenAI API key and model name are read from server-side environment secrets (`OPENAI_API_KEY` and `OPENAI_MODEL`). They are not meant to be exposed in the browser bundle.
- Supabase is used for the serverless chat function. This project does **not** currently use a Supabase database for rights, profiles, chat history, or vector embeddings.

### Main data files

The app’s reference content is maintained as structured TypeScript data in the repository:

| Content | File |
|---|---|
| Rights, places, and professions | `src/data/rights.ts` |
| Complaint categories and result plans | `src/data/complaints.ts` |
| Letter templates | `src/data/letters.ts` |
| Articles | `src/data/articles.ts` |
| Helplines and portals | `src/data/emergency.ts` |
| English, Hindi, and Marathi UI text | `src/data/translations.ts` |
| Search synonyms | `src/data/synonyms.ts` |

These files are the source of truth for the prototype’s knowledge. The chatbot function imports some of the same data, so it can retrieve relevant entries without first querying a separate database.

## 4. Where information and user data are stored

This is a useful interview answer because “data” can mean either the app’s legal reference content or information entered by a user.

### App and legal reference content

The guides, translations, complaint plans, letter templates, helpline directory, and articles live in the project’s TypeScript data files. The AI function imports rights, professions, and complaint results from those files. There is no live legal-content database or vector database in this MVP.

### User information on the device

The browser uses `localStorage` for the selected language, profile, consent flag, saved chat display history, complaint checklist state, and feedback counts. These use `ns.*` keys. “Delete my data” clears those keys. The letter preview and PDF are generated in the browser; the PDF code does not upload the filled letter to the project server.

In safety mode, chat history is not saved to local storage. A chat message that is sent to the AI still travels over the network to the Supabase function and then to OpenAI. The code does not write chat messages to a project database, but do not promise anything about an external provider’s retention policy unless you have checked its current terms.

### Chat request data flow

1. The browser sends the message, selected language, profession ID, and recent conversation history to the Supabase Edge Function.
2. The function validates the request and checks for emergency keywords.
3. For a normal query, it retrieves matching app entries and builds a prompt.
4. If there is usable context and the server secrets are configured, it sends the prompt and a short conversation history to OpenAI.
5. The function returns the answer and source entry IDs. The UI displays links to the matching app pages.

The function limits a message to 1,000 characters, passes at most the last six history messages to the model, and has a basic in-memory limit of 20 requests per IP in ten minutes. That rate limiter is instance-local, so a production deployment would need a shared rate-limit store for a stronger guarantee.

## 5. How the RAG chatbot works

**RAG** means **Retrieval-Augmented Generation**. Instead of asking a language model to answer from general memory alone, the application first retrieves relevant reference material and gives that material to the model as context.

In this project the flow is:

1. **Prepare reference entries.** The Edge Function turns verified rights and complaint results into text entries. Each entry includes a title, plain-language explanation or steps, source-law information, and last-verified date. It also carries keywords from the English, Hindi, and Marathi content.
2. **Check for emergencies.** A simple keyword check runs before the AI call. For a detected emergency phrase, the function returns a safety response and emergency route without asking the model to answer first.
3. **Retrieve candidates.** The function normalizes the question, splits it into words, scores entries when their text or keywords contain those words, adds a small boost for the user’s profession, sorts by score, and keeps up to five entries.
4. **Build the prompt.** The function tells the model to answer in the selected language, use only the supplied context, avoid inventing legal facts, and say when the context does not contain the answer. It includes source details and a short recent chat history.
5. **Generate and return.** The function calls OpenAI with a low temperature and a response-token limit. It returns the response plus source IDs, which the UI shows as links to the relevant guide pages.
6. **Fall back safely.** If no entries match, secrets are missing, the provider fails, or the request is offline, the app gives a fallback or unavailable message rather than making up an answer.

### What kind of retrieval is implemented?

Be precise: this is a **small keyword and substring retrieval approach**, not embedding-based semantic search. The project does not currently generate embeddings and does not use Pinecone, pgvector, or another vector store. For a relatively small, structured content set, this keeps the MVP simple and easy to inspect. It can miss paraphrases or nuanced questions, so semantic embeddings and a measured retrieval evaluation would be possible future improvements.

### Important current content status

The data constructors in `src/data/rights.ts` and `src/data/complaints.ts` mark the current legal entries as `verified: false`. The Edge Function only adds entries with `verified: true` to its retrieval context. The browser chat can still answer common catalog questions deterministically from those entries, link to the relevant guide, and label the content as awaiting legal review. The OpenAI generation path needs server secrets and reviewed entries before it can generate grounded legal answers. Do not claim that a vector database is running or that the current catalog has been legally validated.

## 6. Example answer: “How does a user make a complaint?”

> The user selects an issue category and then a more specific problem. The app maps that choice to a predefined result, so the main complaint flow is deterministic rather than generated by AI. The result page shows immediate steps, who to contact, helplines or portals, documents to keep, a time-limit note, and escalation steps. A checklist can be saved locally. If the result has a letter template, the user fills it in, previews it, and downloads a PDF generated on the device. I use the AI assistant as an additional information guide, not as the authority deciding which complaint result applies.

## 7. Likely interview questions and sample answers

### “Tell me about this project.”

> NyaySaathi is a multilingual legal-information and complaint-guidance web app for India. It organizes basic rights by everyday situation and profession, guides users through complaint options, and helps them prepare a letter draft. I used React, TypeScript, and Vite for the app, and a Supabase Edge Function plus the OpenAI API for a guarded chatbot. The focus was to make the information actionable, readable on a phone, and safer by showing sources and using a fallback when reviewed context is missing.

### “Why did you build it?”

> People often need a practical next step, not a long legal article. I designed the app to connect a plain-language explanation to an action, a public resource, or a complaint draft. I also wanted the same core guidance to be available in English, Hindi, and Marathi.

### “Where do you store the knowledge base?”

> In this MVP, the knowledge base is structured TypeScript data in the repository, mainly under `src/data`. The chat function imports rights and complaint data and retrieves from those entries. I have not connected a vector database or a separate content database. For a larger production system, I would add a reviewed content pipeline and could move retrieval to a database with embeddings if evaluation showed keyword matching was not enough.

### “Is it really RAG if there are no embeddings?”

> Yes, RAG describes retrieving reference context before generation; retrieval does not have to use embeddings. My current retriever uses normalized keyword overlap and substring matching to select up to five entries. It is a lightweight lexical RAG design. I would describe it that way rather than call it vector search.

### “How is this different from just prompting ChatGPT?”

> The app supplies its own relevant reference entries to the model, instructs it to stay within that context, and returns source IDs for the UI to link back to app content. If no usable entry is found, the function returns a fallback. That gives the product more control over the source material than an open-ended prompt, though it does not remove the need for legal review or evaluation.

### “What happens when the answer is not in your data?”

> If the question matches an app guide, the browser returns the relevant guide steps and a link. If there is no match, the Edge Function can answer from verified context when configured; otherwise, the chat says it could not find a guide and points to free legal aid. Emergency phrases receive safety guidance first.

### “How do you prevent hallucinations?”

> I reduce the chance by retrieving from a small source set, prompting the model to use only that context and not invent laws or deadlines, keeping the temperature low, showing source links, and falling back when retrieval is empty. These are safeguards, not a guarantee. I would still need legal reviewers, adversarial testing, and answer-quality monitoring before real-world deployment.

### “Is the chatbot currently answering from verified legal content?”

> The app can answer common catalog questions with prewritten guide content and clearly labels those entries as unverified. The server’s AI function filters for verified entries, so it will not generate a legal answer from the current unreviewed catalog. The next step is legal review and verification of the source entries, then evaluating retrieval and answers against a question set.

### “Do you train or fine-tune the model?”

> No. I do not train or fine-tune a model. I call the OpenAI API at request time and provide retrieved context in the prompt. That is cheaper and easier to update for this prototype than training a custom model, and the curated data remains separate from the model.

### “What does Supabase do here?”

> Supabase hosts the Edge Function that sits between the browser and OpenAI. The function keeps the OpenAI secret on the server side, validates the request, runs emergency and retrieval logic, calls the model, and returns a compact response. The project does not currently use Supabase Postgres to store the legal content or user profiles.

### “What user data leaves the browser?”

> The profile and complaint checklist are stored locally in the browser. When a user sends a chat message, the message, selected language, profession ID, and a short recent conversation history are sent to the Edge Function, which may forward the prompt and history to OpenAI. The letter fields are rendered and turned into a PDF in the browser. I would clearly disclose the chat data flow and provider handling before a public launch.

### “How does the complaint wizard use AI?”

> The complaint wizard does not rely on AI to make its main decision. It uses predefined categories and result IDs, which makes that path predictable. The assistant is a separate optional feature for answering general questions from retrieved content. Keeping the wizard deterministic limits the risk of AI selecting an inappropriate complaint route.

### “How does search work?”

> Search builds an in-memory index from the rights, professions, complaint categories, and articles. Fuse.js does fuzzy matching on titles and searchable text, and a synonym map expands common terms. It is different from the chatbot retrieval: search returns matching pages, while the chat retriever selects context for a language model.

### “How do you handle multiple languages?”

> UI strings and content use a shared English/Hindi/Marathi shape. A language context tracks the selection, and the language is stored locally. Search includes localized text and synonyms. The chat function receives the selected language and asks the model to reply in it. The quality of legal translations still needs human review.

### “What did you do for privacy?”

> I minimize server-side storage in this MVP: profile, checklist, feedback counts, and chat display history are local, and there is no project database for them. The app has a delete-data action and a safety mode that avoids saving chat history locally. Chat still needs a network request when used, so I would explain that clearly and review the external provider’s current data terms before launch.

### “What did you do for emergency or harmful situations?”

> The chat UI and Edge Function both include emergency keyword checks. A match opens the emergency interface and returns a short localized safety response without waiting for a generated legal answer. It is a basic safeguard, not a complete crisis detector, so it needs broad language testing and should always make direct emergency resources easy to reach.

### “What was a technical challenge?”

> A key challenge was combining useful AI with a high-stakes topic. I separated the deterministic complaint flow from the optional model response, kept content in structured files with source and verification metadata, put the model key behind a server function, and made missing context result in a fallback. Another challenge was making the interface and content work across three languages and small mobile screens.

### “What would you improve next?”

> First, I would have legal reviewers verify every entry and helpline, then build a test set of realistic questions in all three languages. I would measure whether retrieval finds the right source and whether answers stay grounded. After that, I would improve retrieval for paraphrases, add monitoring that avoids storing sensitive text, strengthen rate limiting with shared storage, and run accessibility and offline checks on real devices.

### “How would you evaluate the chatbot?”

> I would create reviewed questions with expected source IDs and safe answer points. I would measure retrieval recall—whether the right entries are found—plus answer faithfulness, citation correctness, fallback behavior, language quality, and emergency detection. I would include unknown questions and adversarial prompts, and have a qualified reviewer assess legal accuracy. I would not use a fluent answer alone as proof of correctness.

### “What are the limitations?”

> The legal content is currently unverified, the chatbot’s retriever is keyword based, and the emergency check relies on a finite phrase list. The app is an information prototype, not legal advice. It also depends on network and provider availability for AI. Before public use, content review, better multilingual evaluation, deployment security checks, and clearer provider privacy disclosure are needed.

## 8. A simple architecture diagram

```text
User on phone or browser
        |
        v
React + TypeScript app (Vite)
  |        |             |
  |        |             +--> localStorage: language, profile,
  |        |                  checklist, local chat display history
  |        +--> local TypeScript data: rights, complaints,
  |             articles, letters, sources, translations
  |
  +--> Search: Fuse.js + synonym expansion
  |
  +--> Chat request over HTTPS
             |
             v
      Supabase Edge Function
        | emergency check
        | keyword retrieval from verified app entries
        | guarded prompt and input limits
        v
      OpenAI Chat Completions API
             |
             v
      Answer + source IDs back to the UI
```

## 9. Quick technical terms

- **LLM:** a language model that generates text from a prompt.
- **RAG:** retrieving relevant reference material and adding it to the model’s prompt before generation.
- **Embedding:** a numeric representation of text used to compare meaning. This project does not currently use embeddings.
- **Vector database:** a store designed to find nearby embeddings. This project does not currently use one.
- **Edge Function:** a server-side function that runs on a platform such as Supabase, so secrets and API calls do not have to live in the browser.
- **Grounding:** tying an answer to supplied source material and refusing or falling back when that material is missing.
- **Hallucination:** plausible-sounding generated text that is not supported by the facts or sources.

## 10. Last-minute interview reminders

- Say **“keyword-based RAG”** or **“lexical retrieval,”** not “vector database RAG.”
- Say **“the model is called through the OpenAI API”**, not “I trained my own model.”
- Describe `space.md` as the product/technical specification used to guide the MVP.
- Explain both data stores: reference content is in TypeScript files; user settings are mostly in browser local storage.
- Be transparent that current legal entries are unverified and therefore filtered out of chat retrieval.
- Emphasize that the complaint wizard is predefined and deterministic; the model is not deciding a person’s legal case.
- Describe this as a prototype for general legal information, not a production legal service.
