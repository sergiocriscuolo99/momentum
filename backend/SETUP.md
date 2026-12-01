# JARVIS AI Live — Gemini, senza OpenAI

Frontend già configurato per Gemini 3.8 Live, voce Charon. La disponibilità gratuita e le quote dipendono dal progetto Google: mantieni la fatturazione disattivata se non vuoi spendere. Nessuna chiave nel repository.

1. Accedi a https://dash.cloudflare.com/ → Workers & Pages → Create → Worker. Apri l'editor, sostituisci tutto con backend/worker.js e pubblica.
2. In Settings → Variables and Secrets aggiungi come Secret GEMINI_API_KEY (la chiave di Google AI Studio) e JARVIS_ACCESS_CODE (un codice casuale distinto di almeno 16 caratteri, meglio 32). Non inserirli nei sorgenti. Se necessario, ridistribuisci il Worker. Facoltativamente GEMINI_MODEL può indicare un modello Live accessibile al progetto; quello predefinito è gemini-3.8-live.
3. Copia l'URL HTTPS workers.dev del Worker (senza /live). Apri https://sergiocriscuolo99.github.io/momentum/ → JARVIS → AI Live → Configura collegamento sicuro. Inserisci l'URL e il codice personale, NON la chiave Gemini.
4. Avvia AI Live. Premi Parla, consenti il microfono, poi Fine per terminare il messaggio. Puoi anche scrivere. Se serve premi Attiva audio. La sessione termina dopo 8 minuti o in background.
5. Condivisione del piano facoltativa; audio e testo della conversazione vengono inviati a Google e possono essere utilizzati per migliorare i prodotti nel piano gratuito.

Il Worker verifica origine e codice personale; non condividere il codice. Usa rate limiting aggiuntivo se disponibile. La modalità locale è indipendente. Il deployment del Worker e il test reale su telefono non sono ancora eseguiti. Se Gemini rifiuta il livello gratuito, non attivare fatturazione se non vuoi costi.

Documentazione: https://ai.google.dev/gemini-api/docs/live-api e https://ai.google.dev/gemini-api/docs/pricing .
