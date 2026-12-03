// ============================================================
// LYON LEAGUE - SCRIPT AMMINISTRAZIONE
// Contiene lo script originale + Match Control System.
// File: scriptamm.js
// ============================================================


// ============================================================
// 1. GESTIONE DELLE TENDINE
// ============================================================

function toggleTendina(id) {
    const contents = document.querySelectorAll('.tendina-content');
    contents.forEach(content => content.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}


// ============================================================
// 2. SORTEGGIO BASE
// ============================================================

let giornate = [];
let indiceGiornata = 0;

// Aggiorna i campi in base al numero di squadre.
function aggiornaCampi() {
    const numero = Number(document.getElementById("numeroSquadre").value);
    const contenitore = document.getElementById("campiSquadre");

    contenitore.innerHTML = "";

    for (let i = 0; i < numero; i++) {
        const input = document.createElement("input");

        input.id = "squadra" + i;
        input.placeholder = "Squadra " + (i + 1);
        input.style.padding = "10px";
        input.style.borderRadius = "8px";

        contenitore.appendChild(input);
    }

    resetta();
}

// Mescola casualmente gli elementi di un array.
function mescola(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

// Crea una giornata con tutte le partite possibili tra le squadre ricevute.
function creaGiornata(squadre, riposa = null) {
    let partite = [];

    for (let i = 0; i < squadre.length; i++) {
        for (let j = i + 1; j < squadre.length; j++) {
            partite.push([squadre[i], squadre[j]]);
        }
    }

    mescola(partite);

    return {
        partite: partite,
        riposa: riposa
    };
}

// Genera il calendario.
function generaSorteggio() {
    const numero = Number(document.getElementById("numeroSquadre").value);
    let squadre = [];

    for (let i = 0; i < numero; i++) {
        const nome = document.getElementById("squadra" + i).value.trim();

        if (nome === "") {
            alert("Inserisci il nome di tutte le squadre!");
            return;
        }

        if (squadre.includes(nome)) {
            alert("Non puoi inserire due squadre con lo stesso nome!");
            return;
        }

        squadre.push(nome);
    }

    // Mescola l'ordine delle squadre.
    mescola(squadre);

    giornate = [];
    indiceGiornata = 0;

    // VERSIONE 3 SQUADRE.
    if (numero === 3) {
        // Tre triangolari senza riposo.
        for (let i = 0; i < 3; i++) {
            giornate.push(creaGiornata(squadre));
        }
    }

    // VERSIONE 4 SQUADRE.
    else {
        // Ogni giornata una squadra riposa.
        for (let i = 0; i < 4; i++) {
            let partecipanti = [];

            for (let j = 0; j < 4; j++) {
                if (j !== i) {
                    partecipanti.push(squadre[j]);
                }
            }

            giornate.push(creaGiornata(partecipanti, squadre[i]));
        }
    }

    // Nasconde il vecchio calendario e mostra la prima giornata.
    document.getElementById("contenitore").innerHTML = "";
    document.getElementById("prossimaGiornata").style.display = "inline-block";

    mostraProssimaGiornata();
}

// Mostra una giornata alla volta.
function mostraProssimaGiornata() {
    if (indiceGiornata >= giornate.length) {
        return;
    }

    const giornata = giornate[indiceGiornata];
    const numero = indiceGiornata + 1;

    const div = document.createElement("div");
    div.className = "blocco";
    div.style.padding = "20px";
    div.style.margin = "15px auto";
    div.style.borderRadius = "12px";
    div.style.maxWidth = "400px";
    div.style.textAlign = "center";

    const titolo = document.createElement("h3");
    titolo.textContent = "GIORNATA " + numero;
    div.appendChild(titolo);

    giornata.partite.forEach(function(partita, i) {
        const riga = document.createElement("p");

        riga.textContent = (i + 1) + "° Match: ";

        const forte = document.createElement("strong");
        forte.textContent = partita[0] + " vs " + partita[1];

        riga.appendChild(forte);
        div.appendChild(riga);
    });

    if (giornata.riposa !== null) {
        const riposo = document.createElement("p");

        riposo.style.marginTop = "15px";
        riposo.style.fontWeight = "bold";
        riposo.style.opacity = "0.7";
        riposo.textContent = "RIPOSA: " + giornata.riposa;

        div.appendChild(riposo);
    }

    document.getElementById("contenitore").appendChild(div);

    indiceGiornata++;

    const pulsante = document.getElementById("prossimaGiornata");

    if (indiceGiornata >= giornate.length) {
        pulsante.textContent = "CALENDARIO COMPLETATO";
        pulsante.disabled = true;
    } else {
        pulsante.textContent = "MOSTRA PROSSIMA GIORNATA";
        pulsante.disabled = false;
    }
}

// Reset completo del sorteggio base.
function resetta() {
    giornate = [];
    indiceGiornata = 0;

    document.getElementById("contenitore").innerHTML = "";

    const pulsante = document.getElementById("prossimaGiornata");

    pulsante.style.display = "none";
    pulsante.disabled = false;
    pulsante.textContent = "MOSTRA PROSSIMA GIORNATA";
}


// ============================================================
// 3. SORTEGGIO LYON LEAGUE HOLIDAYS
// ============================================================

function simulaPersonalizzato() {
    const s1 = document.getElementById("p_a").value.trim();
    const s2 = document.getElementById("p_b").value.trim();
    const s3 = document.getElementById("p_c").value.trim();

    const cont = document.getElementById("contenitore-personalizzato");

    if (!s1 || !s2 || !s3) {
        alert("Inserisci i nomi di tutte e 3 le squadre");
        return;
    }

    if (s1 === s2 || s1 === s3 || s2 === s3) {
        alert("Inserisci tre nomi di squadra differenti.");
        return;
    }

    cont.innerHTML = "";

    let squadre = [s1, s2, s3];

    for (let i = squadre.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [squadre[i], squadre[j]] = [squadre[j], squadre[i]];
    }

    const SqA = squadre[0];
    const SqB = squadre[1];
    const SqC = squadre[2];

    const g1 = document.createElement("div");
    g1.className = "blocco";
    g1.innerHTML = `
        <h3>GIORNATA 1</h3>
        1° Match: <strong>${SqA} vs ${SqB}</strong> <small>(Riposa: ${SqC})</small><br>
        2° Match: <strong>${SqB} vs ${SqC}</strong> <small>(Riposa: ${SqA})</small><br>
        3° Match: <strong>${SqC} vs ${SqA}</strong> <small>(Riposa: ${SqB})</small>
    `;
    cont.appendChild(g1);

    const g2 = document.createElement("div");
    g2.className = "blocco";
    g2.innerHTML = `
        <h3>GIORNATA 2</h3>
        1° Match: <strong>${SqB} vs ${SqC}</strong> <small>(Riposa: ${SqA})</small><br>
        2° Match: <strong>${SqC} vs ${SqA}</strong> <small>(Riposa: ${SqB})</small><br>
        3° Match: <strong>${SqA} vs ${SqB}</strong> <small>(Riposa: ${SqC})</small>
    `;
    cont.appendChild(g2);

        const g3 = document.createElement("div");
    g3.className = "blocco";
    g3.innerHTML = `
        <h3>GIORNATA 3</h3>
        1° Match: <strong>${SqC} vs ${SqA}</strong> <small>(Riposa: ${SqB})</small><br>
        2° Match: <strong>${SqA} vs ${SqB}</strong> <small>(Riposa: ${SqC})</small><br>
        3° Match: <strong>${SqB} vs ${SqC}</strong> <small>(Riposa: ${SqA})</small>
    `;
    cont.appendChild(g3);
}

function resettaPersonalizzato() {
    document.getElementById("contenitore-personalizzato").innerHTML = "";
    document.getElementById("p_a").value = "";
    document.getElementById("p_b").value = "";
    document.getElementById("p_c").value = "";
}


// ============================================================
// 4. DADO
// ============================================================

const configurazioniDado = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8]
};

function mostraFaccia(numero) {
    const dado = document.getElementById("dado");
    dado.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        const cella = document.createElement("div");
        cella.className = "punto";

        if (configurazioniDado[numero].includes(i)) {
            const classeDimensione = (numero === 1)
                ? "dado-logo logo-grande"
                : "dado-logo";

            cella.innerHTML = `<img src="img/lyon-logo.png" class="${classeDimensione}" alt="logo">`;
        }

        dado.appendChild(cella);
    }
}

const messaggiRisultato = {
    1: '1VS1 CON PORTIERE <br> <h6>(CHE NON POTRÀ USCIRE DALLA PROPRIA METÀ DI CAMPO)</h6>',
    2: "2VS2",
    3: "3VS3"
};

function lanciaDado() {
    const dado = document.getElementById("dado");

    dado.classList.add("roll");

    setTimeout(() => {
        const numero = Math.floor(Math.random() * 3) + 1;

        mostraFaccia(numero);

        document.getElementById("risultatoDado").innerHTML =
            messaggiRisultato[numero];

        dado.classList.remove("roll");
    }, 700);
}

mostraFaccia(1);


// ============================================================
// 5. CARTE
// ============================================================

const carte = [
    { img: "img/cards/star-player.png", titolo: "STAR PLAYER" },
    { img: "img/cards/gol2x.png", titolo: "GOL 2X (3 min)" },
    { img: "img/cards/sospensione.png", titolo: "SOSPENSIONE (3 min)" },
    { img: "img/cards/rigore.png", titolo: "RIGORE" },
    { img: "img/cards/shootout.png", titolo: "SHOOTOUT" },
    { img: "img/cards/testa-croce.png", titolo: "TESTA O CROCE" },
    { img: "img/cards/jolly.png", titolo: "JOLLY: CARTA SCELTA, RUBA CARTA" }
];

function pescaCarta() {
    const carta = carte[Math.floor(Math.random() * carte.length)];

    document.getElementById("cartaPescata").innerHTML = `
        <div class="carta-pescata">
            <img src="${carta.img}" class="immagine-carta" alt="${carta.titolo}">
            <div class="carta-titolo">${carta.titolo}</div>
        </div>
    `;
}


// ============================================================
// 6. GETTONI PENALITÀ
// ============================================================

const gettoni = document.querySelectorAll(".gettone, .ammonizione");

gettoni.forEach(function(gettone) {
    gettone.addEventListener("click", function() {
        gettoni.forEach(function(altroGettone) {
            if (altroGettone !== gettone) {
                altroGettone.classList.remove("mostra-balloon");
            }
        });

        gettone.classList.toggle("mostra-balloon");
    });
});


// ============================================================
// 7. MATCH CONTROL SYSTEM - DATABASE NOTA
// ============================================================

// NOTA è l'archivio interno dei giocatori.
// Per aggiungere giocatori, inserisci gli oggetti negli array
// "giocatori" della squadra corrispondente.
//
// Esempio:
// { nome: "Mario Rossi", ruolo: "Attaccante" }
//
// Ruoli consigliati:
// Portiere, Difensore, Centrocampista, Attaccante.

const databaseNOTA = [
    {
      id: "black",
      nome: "Black Rage",
      giocatori: [
        { nome: "Antox", ruolo: "por/cen" },
        { nome: "Mauro", ruolo: "dif / cen" },
        { nome: "Paolos", ruolo: "dif / cen" },
        { nome: "Tota", ruolo: "dif / por" },
        { nome: "Samuele", ruolo: "cen / att" },
        { nome: "Alessio", ruolo: "att / cen" },
        { nome: "Antonello", ruolo: "att / cen" },
        { nome: "Domenico", ruolo: "att / cen" },
        { nome: "Ivan", ruolo: "att / cen" },
        { nome: "Nicolino", ruolo: "att / cen" },
        { nome: "Tony", ruolo: "att / cen" },
      ]
    },
    {
      id: "flash",
      nome: "Flash Tigers",
      giocatori: [
        { nome: "Lupis", ruolo: "por" },
        { nome: "Marzullo Mattia", ruolo: "dif" },
        { nome: "Romito Giacomo", ruolo: "dif" },
        { nome: "Moneta", ruolo: "dif / por" },
        { nome: "Fabio", ruolo: "dif / cen" },
        { nome: "Sciaco", ruolo: "cen / dif" },
        { nome: "Traversa", ruolo: "cen" },
        { nome: "Ale G.", ruolo: "cen" },
        { nome: "Davide L.", ruolo: "cen / att" },
        { nome: "Partipilo", ruolo: "att / dif" },
        { nome: "Pepe", ruolo: "att / cen" },
      ]
    },
    {
      id: "raton",
      nome: "Ratòn FC",
      giocatori: [
        { nome: "Andrea M.", ruolo: "por / dif" },
        { nome: "Ivan", ruolo: "por / cen" },
        { nome: "Gabrielino", ruolo: "dif / cen" },
        { nome: "Mattia Santorsola", ruolo: "dif / att" },
        { nome: "Daniele", ruolo: "cen / dif" },
        { nome: "Giuse", ruolo: "cen / dif" },
        { nome: "Granata", ruolo: "cen / dif" },
        { nome: "Luca Marzullo", ruolo: "cen" },
        { nome: "Gabbo Santorsola", ruolo: "att" },
      ]
    },

    {
        id: "team4",
        nome: "Squadra 4",
        giocatori: [
            // Inserisci qui i giocatori della quarta squadra.
        ]
    }
];


// ============================================================
// 8. PALETTE DELLE QUATTRO SQUADRE
// ============================================================

const paletteSquadre = {
    black: {
        color: "#e8e53f",
        light: "#E6BD52",
        dark: "#191c22"
    },
    flash: {
        color: "#2bd9f0",
        light: "#E6BD52",
        dark: "#1a2575"
    },
    raton: {
        color: "#dffff9",
        light: "#E6BD52",
        dark: "#0a2723"
    },
    team4: {
        color: "#9D83E8",
        light: "#D7C8FF",
        dark: "#493477"
    }
};


// ============================================================
// 9. VARIABILI DELLA PARTITA
// ============================================================

const DURATA_PARTITA = 20 * 60 * 1000;

let tempoPartita = 0;
let intervalloPartita = null;
let ultimoAggiornamento = 0;
let partitaChiusa = false;

let punteggi = [0, 0];

let timerSecondari = [
    { cambio: 0, espulsione: 0 },
    { cambio: 0, espulsione: 0 }
];

let registroPartita = [];


// ============================================================
// 10. FUNZIONI DI SUPPORTO
// ============================================================

function formatoTempo(ms) {
    const secondi = Math.ceil(ms / 1000);
    const minuti = Math.floor(secondi / 60);
    const resto = secondi % 60;

    return String(minuti).padStart(2, "0") + ":" +
        String(resto).padStart(2, "0");
}

function squadraSelezionata(indice) {
    const id = indice === 0
        ? document.getElementById("teamSinistra").value
        : document.getElementById("teamDestra").value;

    return databaseNOTA.find(function(squadra) {
        return squadra.id === id;
    });
}

function nomeSquadra(id) {
    const squadra = databaseNOTA.find(function(s) {
        return s.id === id;
    });

    return squadra ? squadra.nome : "Squadra";
}


// ============================================================
// 11. INIZIALIZZAZIONE E SELEZIONE SQUADRE
// ============================================================

function inizializzaSquadrePartita() {
    const sinistra = document.getElementById("teamSinistra");
    const destra = document.getElementById("teamDestra");

    databaseNOTA.forEach(function(squadra) {
        const opzione1 = document.createElement("option");
        opzione1.value = squadra.id;
        opzione1.textContent = squadra.nome;

                sinistra.appendChild(opzione1);

        const opzione2 = document.createElement("option");
        opzione2.value = squadra.id;
        opzione2.textContent = squadra.nome;
        destra.appendChild(opzione2);
    });

    sinistra.value = "black";
    destra.value = "flash";

    aggiornaSquadrePartita();
}

function aggiornaSquadrePartita() {
    const sinistra = document.getElementById("teamSinistra");
    const destra = document.getElementById("teamDestra");

    // Evita che venga selezionata due volte la stessa squadra.
    if (sinistra.value === destra.value) {
        alert("Devi selezionare due squadre differenti!");

        const alternativa = databaseNOTA.find(function(s) {
            return s.id !== sinistra.value;
        });

        if (alternativa) {
            destra.value = alternativa.id;
        }
    }

    const squadra1 = squadraSelezionata(0);
    const squadra2 = squadraSelezionata(1);

    if (!squadra1 || !squadra2) {
        return;
    }

    document.getElementById("nomeTeamSinistra").textContent =
        squadra1.nome.toUpperCase();

    document.getElementById("nomeTeamDestra").textContent =
        squadra2.nome.toUpperCase();

    applicaPalette(0, squadra1.id);
    applicaPalette(1, squadra2.id);

    // Aggiorna l'elenco delle sole due squadre in campo.
    aggiornaSquadreEvento();
    aggiornaGiocatoriEvento();
}

function applicaPalette(indice, id) {
    const palette = paletteSquadre[id];
    const elemento = document.getElementById(
        indice === 0 ? "boxTeamSinistra" : "boxTeamDestra"
    );

    if (!palette || !elemento) {
        return;
    }

    elemento.style.setProperty("--team-color", palette.color);
    elemento.style.setProperty("--team-light", palette.light);
    elemento.style.setProperty("--team-dark", palette.dark);
}


// ============================================================
// 12. PUNTEGGIO
// ============================================================

function modificaPunteggio(indice, variazione) {
    punteggi[indice] += variazione;

    if (punteggi[indice] < 0) {
        punteggi[indice] = 0;
    }

    aggiornaPunteggio();
}

function aggiornaPunteggio() {
    const elementi = [
        document.getElementById("punteggioSinistra"),
        document.getElementById("punteggioDestra")
    ];

    for (let i = 0; i < 2; i++) {
        elementi[i].textContent = punteggi[i];

        elementi[i].classList.remove("digit-2", "digit-3");

        const cifre = String(punteggi[i]).length;

        if (cifre === 2) {
            elementi[i].classList.add("digit-2");
        }

        if (cifre >= 3) {
            elementi[i].classList.add("digit-3");
        }
    }
}


// ============================================================
// 13. CRONOMETRO PRINCIPALE
// ============================================================

function avviaPartita() {
    if (partitaChiusa || tempoPartita >= DURATA_PARTITA) {
        return;
    }

    if (intervalloPartita !== null) {
        return;
    }

    avviaIntervallo();
}

function riprendiPartita() {
    if (partitaChiusa || tempoPartita >= DURATA_PARTITA) {
        return;
    }

    if (intervalloPartita !== null) {
        return;
    }

    avviaIntervallo();
}

function avviaIntervallo() {
    ultimoAggiornamento = Date.now();

    intervalloPartita = setInterval(function() {
        const adesso = Date.now();
        const differenza = adesso - ultimoAggiornamento;

        ultimoAggiornamento = adesso;

        // Aggiorna il cronometro ufficiale.
        tempoPartita += differenza;

        if (tempoPartita >= DURATA_PARTITA) {
            tempoPartita = DURATA_PARTITA;

            pausaPartita();
            aggiornaCronometro();

            document.getElementById("statoPartita").textContent =
                "TEMPO TERMINATO";

            return;
        }

        // Aggiorna i timer secondari con lo stesso tempo trascorso.
        for (let i = 0; i < 2; i++) {
            if (timerSecondari[i].cambio > 0) {
                timerSecondari[i].cambio -= differenza;

                if (timerSecondari[i].cambio < 0) {
                    timerSecondari[i].cambio = 0;
                }
            }

            if (timerSecondari[i].espulsione > 0) {
                timerSecondari[i].espulsione -= differenza;

                if (timerSecondari[i].espulsione < 0) {
                    timerSecondari[i].espulsione = 0;
                }
            }
        }

        aggiornaCronometro();
        aggiornaTimerSecondari();
    }, 100);

    aggiornaControlliPartita();
    aggiornaTimerSecondari();
}

function pausaPartita() {
    if (intervalloPartita !== null) {
        clearInterval(intervalloPartita);
        intervalloPartita = null;
    }

    aggiornaControlliPartita();
    aggiornaTimerSecondari();
}

function chiudiPartita() {
    pausaPartita();
    partitaChiusa = true;

    document.getElementById("statoPartita").textContent =
        "PARTITA CHIUSA";

    aggiornaControlliPartita();
    aggiornaTimerSecondari();
}

function aggiornaCronometro() {
    document.getElementById("cronometroPartita").textContent =
        formatoTempo(tempoPartita);

    const percentuale = (tempoPartita / DURATA_PARTITA) * 100;

    document.getElementById("clockProgressBar").style.width =
        percentuale + "%";
}

function aggiornaControlliPartita() {
    const avvia = document.getElementById("btnAvviaPartita");
    const riprendi = document.getElementById("btnRiprendiPartita");
    const pausa = document.getElementById("btnPausaPartita");
    const chiudi = document.getElementById("btnChiudiPartita");
    const stato = document.getElementById("statoPartita");

    avvia.style.display = "none";
    riprendi.style.display = "none";
    pausa.style.display = "none";
    chiudi.style.display = "none";

    if (partitaChiusa) {
        stato.textContent = "PARTITA CHIUSA";
        return;
    }

    if (intervalloPartita !== null) {
        stato.textContent = "LIVE";
        pausa.style.display = "inline-block";
    } else if (tempoPartita === 0) {
        stato.textContent = "IN ATTESA";
        avvia.style.display = "inline-block";
    } else {
        stato.textContent = tempoPartita >= DURATA_PARTITA
            ? "TEMPO TERMINATO"
            : "IN PAUSA";

        riprendi.style.display = "inline-block";
    }

    if (tempoPartita > 0) {
        chiudi.style.display = "inline-block";
    }
}

function resettaPartita() {
    const conferma = confirm(
        "Vuoi davvero azzerare la partita e tutti i relativi timer?"
    );

    if (!conferma) {
        return;
    }

        pausaPartita();

    tempoPartita = 0;
    partitaChiusa = false;
    punteggi = [0, 0];

    timerSecondari = [
        { cambio: 0, espulsione: 0 },
        { cambio: 0, espulsione: 0 }
    ];

    registroPartita = [];

    aggiornaCronometro();
    aggiornaPunteggio();
    aggiornaTimerSecondari();
    aggiornaRegistro();
    aggiornaControlliPartita();
}


// ============================================================
// 14. TIMER CAMBI ED ESPULSIONI
// ============================================================

function avviaTimerSecondario(indice, tipo) {
    // I timer possono partire soltanto a partita in corso.
    if (intervalloPartita === null || partitaChiusa) {
        return;
    }

    // Impedisce di riavviare un timer già attivo.
    if (timerSecondari[indice][tipo] > 0) {
        return;
    }

    if (tipo === "cambio") {
        timerSecondari[indice][tipo] = 60 * 1000;
    } else {
        timerSecondari[indice][tipo] = 180 * 1000;
    }

    aggiornaTimerSecondari();
}

function aggiornaTimerSecondari() {
    const pulsanti = [
        { indice: 0, tipo: "cambio", id: "cambioSinistra" },
        { indice: 0, tipo: "espulsione", id: "espulsioneSinistra" },
        { indice: 1, tipo: "cambio", id: "cambioDestra" },
        { indice: 1, tipo: "espulsione", id: "espulsioneDestra" }
    ];

    pulsanti.forEach(function(elemento) {
        const bottone = document.getElementById(elemento.id);

        if (!bottone) {
            return;
        }

        const tempo = timerSecondari[elemento.indice][elemento.tipo];

        if (tempo > 0) {
            bottone.textContent = formatoTempo(tempo);
            bottone.classList.add("timer-active");
            bottone.disabled = true;
        } else {
            bottone.textContent = elemento.tipo === "cambio"
                ? "CAMBIO"
                : "ESPULSIONE";

            bottone.classList.remove("timer-active");

            bottone.disabled =
                intervalloPartita === null || partitaChiusa;
        }
    });
}


// ============================================================
// 15. MENU RAPIDO E COLLEGAMENTO A NOTA
// ============================================================

// Riempie il menu squadra soltanto con le due squadre in campo.
function aggiornaSquadreEvento() {
    const select = document.getElementById("squadraEvento");

    if (!select) {
        return;
    }

    const precedente = select.value;

    select.innerHTML = "";

    for (let i = 0; i < 2; i++) {
        const squadra = squadraSelezionata(i);

        if (!squadra) {
            continue;
        }

        const opzione = document.createElement("option");

        opzione.value = squadra.id;
        opzione.textContent = squadra.nome;

        select.appendChild(opzione);
    }

    // Mantiene la squadra selezionata se è ancora tra quelle in campo.
    if (
        precedente === select.options[0]?.value ||
        precedente === select.options[1]?.value
    ) {
        select.value = precedente;
    }
}

// Aggiorna i menu dei giocatori in base alla squadra scelta.
function aggiornaGiocatoriEvento() {
    const selectSquadra = document.getElementById("squadraEvento");
    const selectGiocatore = document.getElementById("giocatoreEvento");
    const selectAssist = document.getElementById("assistEvento");

    if (!selectSquadra || !selectGiocatore || !selectAssist) {
        return;
    }

    const id = selectSquadra.value;

    const squadra = databaseNOTA.find(function(s) {
        return s.id === id;
    });

    selectGiocatore.innerHTML = "";
    selectAssist.innerHTML = "";

    if (!squadra) {
        return;
    }

    const vuoto = document.createElement("option");
    vuoto.value = "";
    vuoto.textContent = "Seleziona giocatore";
    selectGiocatore.appendChild(vuoto);

    const nessunAssist = document.createElement("option");
    nessunAssist.value = "";
    nessunAssist.textContent = "Nessun assist";
    selectAssist.appendChild(nessunAssist);

    squadra.giocatori.forEach(function(giocatore, indice) {
        const opzione = document.createElement("option");

        opzione.value = indice;
        opzione.textContent = giocatore.nome + " · " + giocatore.ruolo;

        selectGiocatore.appendChild(opzione);

        const opzioneAssist = document.createElement("option");

        opzioneAssist.value = indice;
        opzioneAssist.textContent = giocatore.nome;

        selectAssist.appendChild(opzioneAssist);
    });

    aggiornaMenuEvento();
}

// Mostra o nasconde le opzioni pertinenti al tipo di evento.
function aggiornaMenuEvento() {
    const tipo = document.getElementById("tipoEvento").value;
    const autogol = document.getElementById("autogolEvento");
    const assist = document.getElementById("assistContainer");
    const giocatore = document.getElementById("giocatoreEvento");

    if (tipo === "gol") {
        assist.style.display = "block";
        autogol.parentElement.style.display = "flex";
    } else {
        assist.style.display = "none";
        autogol.checked = false;
    }

    if (autogol.checked && tipo === "gol") {
        giocatore.disabled = true;
        giocatore.value = "";
    } else {
        giocatore.disabled = false;
    }
}


// ============================================================
// 16. REGISTRAZIONE EVENTI
// ============================================================

function registraEvento() {
    const tipo = document.getElementById("tipoEvento").value;
    const idSquadra = document.getElementById("squadraEvento").value;
    const indiceGiocatore = document.getElementById("giocatoreEvento").value;
    const indiceAssist = document.getElementById("assistEvento").value;
    const autogol = document.getElementById("autogolEvento").checked;

    const squadra = databaseNOTA.find(function(s) {
        return s.id === idSquadra;
    });

    if (!squadra) {
        alert("Seleziona una squadra!");
        return;
    }

    let giocatore = null;
    let assist = null;

    // Controlla che sia stato selezionato un giocatore,
    // tranne nel caso di autogol.
    if (!autogol) {
        if (indiceGiocatore === "") {
            alert("Seleziona il giocatore!");
            return;
        }

        giocatore = squadra.giocatori[Number(indiceGiocatore)];

        if (!giocatore) {
            alert("Giocatore non valido!");
            return;
        }
    }

    // L'assist è facoltativo e viene considerato solo per un gol normale.
    if (tipo === "gol" && !autogol && indiceAssist !== "") {
        assist = squadra.giocatori[Number(indiceAssist)];

        if (!assist) {
            alert("Assist non valido!");
            return;
        }

        if (assist.nome === giocatore.nome) {
            alert("Il marcatore non può essere anche l'assistman!");
            return;
        }
    }

    const minuto = formatoTempo(tempoPartita);
    let descrizione = "";
    let squadraEvento = squadra.nome;

    if (tipo === "gol") {
        if (autogol) {
            // L'autogol assegna il punto alla squadra avversaria.
            const idSinistra = document.getElementById("teamSinistra").value;
            const idDestra = document.getElementById("teamDestra").value;
                        let indiceAvversario = -1;

            if (idSquadra === idSinistra) {
                indiceAvversario = 1;
            } else if (idSquadra === idDestra) {
                indiceAvversario = 0;
            }

            if (indiceAvversario === -1) {
                alert("La squadra dell'autogol deve essere una delle due in campo!");
                return;
            }

            punteggi[indiceAvversario]++;

            squadraEvento = indiceAvversario === 0
                ? squadraSelezionata(0).nome
                : squadraSelezionata(1).nome;

            descrizione = "AUTOGOL · " + squadra.nome;
        } else {
            // Il gol normale può essere assegnato soltanto a una squadra in campo.
            const idSinistra = document.getElementById("teamSinistra").value;
            const idDestra = document.getElementById("teamDestra").value;

            let indiceSquadra = -1;

            if (idSquadra === idSinistra) {
                indiceSquadra = 0;
            } else if (idSquadra === idDestra) {
                indiceSquadra = 1;
            }

            if (indiceSquadra === -1) {
                alert("Puoi registrare gol solo alle squadre in campo!");
                return;
            }

            punteggi[indiceSquadra]++;

            descrizione = "GOL · " + giocatore.nome;

            if (assist) {
                descrizione += " · Assist: " + assist.nome;
            }
        }

        aggiornaPunteggio();
    } else if (tipo === "giallo") {
        descrizione = "CARTELLINO GIALLO · " + giocatore.nome;
    } else if (tipo === "rosso") {
        descrizione = "CARTELLINO ROSSO · " + giocatore.nome;
    }

    // Inserisce il nuovo evento all'inizio del registro.
    registroPartita.unshift({
        tempo: minuto,
        descrizione: descrizione,
        squadra: squadraEvento
    });

    aggiornaRegistro();

    document.getElementById("messaggioEvento").textContent =
        "Evento registrato correttamente!";

    // Prepara il menu per la registrazione successiva.
    document.getElementById("tipoEvento").value = "gol";
    document.getElementById("autogolEvento").checked = false;
    document.getElementById("assistEvento").value = "";
    document.getElementById("giocatoreEvento").value = "";

    aggiornaMenuEvento();
}


// ============================================================
// 17. REGISTRO PARTITA
// ============================================================

function aggiornaRegistro() {
    const contenitore = document.getElementById("listaEventi");

    contenitore.innerHTML = "";

    if (registroPartita.length === 0) {
        contenitore.innerHTML =
            '<p class="empty-history">Nessun evento registrato.</p>';

        return;
    }

    registroPartita.forEach(function(evento) {
        const elemento = document.createElement("div");
        elemento.className = "history-item";

        const tempo = document.createElement("span");
        tempo.className = "history-time";
        tempo.textContent = evento.tempo;

        const descrizione = document.createElement("span");
        descrizione.className = "history-description";
        descrizione.textContent =
            evento.descrizione + " · " + evento.squadra;

        elemento.appendChild(tempo);
        elemento.appendChild(descrizione);

        contenitore.appendChild(elemento);
    });
}

function cancellaRegistroEventi() {
    if (!confirm("Vuoi cancellare tutti gli eventi registrati?")) {
        return;
    }

    registroPartita = [];
    aggiornaRegistro();
}


// ============================================================
// 18. AVVIO INIZIALE DEL MATCH CONTROL
// ============================================================

// Queste funzioni vengono eseguite una volta quando
// il browser carica questo scriptamm.js.
// Lo script deve essere collegato alla pagina dopo l'HTML.

inizializzaSquadrePartita();
aggiornaCronometro();
aggiornaPunteggio();
aggiornaTimerSecondari();
aggiornaRegistro();
aggiornaControlliPartita();
