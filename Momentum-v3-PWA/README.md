# MOMENTUM V2 — Command Center
Nuova UI cyber-dark, avatar cartoon, sidebar desktop, briefing adattivo e indicatori derivati dalle checklist. Il localStorage conserva la stessa chiave v1; gli aggiornamenti sulla stessa origine non richiedono migrazione. L’avatar cartoon è incluso e sarà pubblico se il sito è pubblico. La fotografia originale non è inclusa. Per un ritratto privato, selezionalo in Impostazioni: resta sul dispositivo, separato dal backup JSON. Se non vuoi pubblicare il ritratto cartoon, sostituisci avatar.webp con un’immagine generica prima di caricare il sito.
PWA statica, mobile-first, senza librerie esterne, senza account, senza tracciamento. Dati salvati nel localStorage del dispositivo; backup JSON e ripristino. Nessuna sincronizzazione tra dispositivi. Le pagine GitHub Pages sono normalmente pubbliche: non caricare il PDF originale, backup o altri dati personali. Il piano integrato è un adattamento personale (esercizi e progressione ispirati alle pp. 20–26 di La Massa Degli Dei v3.0, senza il testo originale), con volume limitato e recuperi adattati. Non è la riproduzione esatta delle 12 settimane. Il selettore settimana è manuale; i workout vengono assegnati in ordine ai giorni attivi. Per un giorno specifico puoi scegliere direttamente A–D dalla scheda. Il diario resta per data, workout e settimana del ciclo. RIR 1–3, riscaldamento 7–10 minuti, recupero più lungo se necessario. La durata è indicativa, non forzare serie per finire in 60 minuti.

## Pubblicazione su GitHub Pages
1. Apri https://github.com/new e crea `momentum` (Public se GitHub Free; non inserire informazioni personali). Puoi inizializzare con README.
2. Estrai lo ZIP. Nel repository usa Add file → Upload files e carica tutti i file contenuti nello ZIP, direttamente nella radice, inclusi icone e manifest. Commit changes su main.
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → main → / (root) → Save.
4. Apri l'URL mostrato da Pages. Per l'account verificato e il nome proposto: https://sergiocriscuolo99.github.io/momentum/ (non ancora attivo al momento della consegna).
5. Installa dal menu del browser; su iPhone usa Safari → Condividi → Aggiungi alla schermata Home. Dopo la prima apertura online, il service worker rende disponibili i file offline. Per provarlo, apri prima online e ricarica una volta dopo l'installazione.

## Prova locale
Dalla cartella del progetto: `python -m http.server 8000` e apri `http://localhost:8000`. Non usare file:// per verificare la PWA. Nessun build richiesto. Per aggiornamenti futuri, incrementare CACHE in sw.js.

## Promemoria
Notifiche native tramite Notifications API e service worker, se il browser le consente, controllate ogni 15 secondi mentre la pagina è attiva. Non sono Web Push in background: GitHub Pages non può eseguire un server di invio, né garantire un orario con app chiusa o telefono bloccato. Usa l'esportazione .ics del giorno/settimana (orari convertiti dal fuso del dispositivo, impostalo su Europe/Rome) e importa nel calendario preferito, verificando che gli avvisi siano attivi. Dopo una modifica, rimuovi gli eventi già importati e importa di nuovo. Per la sveglia usa l'app Orologio del sistema. Il recupero automatico rimuove la sveglia dalla timeline ma non disattiva la sveglia nativa né gli eventi importati. Il filtro luce blu è un promemoria, non un controllo di sistema. Per push affidabile servirebbero backend, scheduler, VAPID, endpoint e consenso; nessuna chiave segreta nel repository.

## Routine
Default lun/mar/gio/ven palestra mattina, mer riposo, weekend flessibile. Pausa pranzo alle 13:30, uscita alle 21:30, sveglia senza palestra mattutina alle 07:20: modificabili. Serata Roma imposta il giorno dopo in recupero, salvo modalità esplicita già selezionata; ripristina quel giorno per riattivare l'automatismo. Se il giorno successivo hai impegni verifica la fattibilità; non guidare assonnato. Obiettivo 7–9 ore di sonno, non 4,5–6 come routine. Non compensa sessioni perse con allenamenti doppi.


## Novità V3
Centro comandi Ctrl/Cmd+K; timer focus 15/25/50 min con pausa, persistenza e storico; missioni giornaliere, check-in energia e sonno manuali, briefing vocale tramite sintesi del dispositivo. Nessun servizio AI o biometrico remoto. I timer scadono in base all’orario assoluto, ma gli avvisi non sono garantiti con app chiusa.
