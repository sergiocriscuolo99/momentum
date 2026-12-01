# JARVIS AI Live — attivazione personale

Frontend: GitHub Pages già aggiornato. Backend: Cloudflare Worker da creare manualmente. Il codice non contiene chiavi. Il modello scelto è gpt-realtime-2.1-mini, voce cedar. Il codice personale non è la chiave OpenAI.

1. Accedi a https://platform.openai.com/ e attiva la fatturazione API separata da ChatGPT Plus. Crea una chiave per un progetto dedicato. Configura budget/avvisi e limiti di utilizzo ove disponibili (gli avvisi di budget non sono un blocco garantito).
2. Vai su https://dash.cloudflare.com/ → Workers & Pages → Create → Worker. Apri l'editor, sostituisci tutto con il contenuto di backend/worker.js e pubblica.
3. Nelle impostazioni del Worker, Variables and Secrets, aggiungi come Secret OPENAI_API_KEY (la chiave API) e JARVIS_ACCESS_CODE (un codice casuale lungo almeno 16 caratteri, meglio 32 o più, generato con un password manager). Non pubblicarli su GitHub e non inviarli in chat. Ridistribuisci il Worker se necessario. Proteggi ulteriormente il servizio con rate limiting se disponibile.
4. Copia l'URL HTTPS del Worker, senza /session. Apri https://sergiocriscuolo99.github.io/momentum/, JARVIS → AI Live → Configura collegamento sicuro. Inserisci URL e codice personale, non la chiave API.
5. Premi Avvia conversazione e consenti il microfono. Se il telefono blocca l'audio, premi Attiva audio o Play. Termina quando hai finito; la sessione si chiude anche dopo 10 minuti lato app o quando l'app passa in background.
6. Facoltativamente spunta la condivisione del piano di oggi e conteggio progressi prima di avviare: i dati vengono inviati a OpenAI. Il modello non modifica la scheda; i comandi locali restano separati.

La chiave è server-side, il codice personale non è salvato dall'app. L'URL è salvato localmente. Il Worker accetta solo l'origine GitHub Pages prevista e il codice personale; il controllo origine non sostituisce l'autenticazione. Non condividere il codice personale. La voce è generata da IA. Il riconoscimento locale del browser resta una modalità separata, non garantita su iPhone. Il deploy Cloudflare e il test su smartphone sono ancora necessari.

Documentazione: https://developers.openai.com/api/docs/guides/voice-webrtc e https://developers.openai.com/api/docs/pricing .
