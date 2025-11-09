let primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607, 613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701, 709, 719, 727, 733, 739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883, 887, 907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997];

let generachiavi = document.getElementById("bottone");
generachiavi.textContent = "genera chiavi";

let Npub;
let Npriv;
let Nvalue;
generachiavi.addEventListener("click", () => {

    let Pindice = Math.floor(Math.random() * primes.length);
    let Qindice = Math.floor(Math.random() * primes.length);

    let contenitore = document.getElementById("contenitore");
    contenitore.classList.add("contorno");
    contenitore.innerHTML = "";

    let P = primes[Pindice];
    let Q = primes[Qindice];

    let Pp = document.createElement("p");
    Pp.textContent = "P = " + P;

    let Pq = document.createElement("p");
    Pq.textContent = "Q = " + Q;

    contenitore.append(Pp);

    contenitore.append(Pq);

    //---------------------------------------

    let N = document.createElement("p");

    Nvalue = P * Q;

    N.textContent = "N = " + Nvalue;

    let V = document.createElement("p");

    let Vvalue = (P - 1) * (Q - 1);

    V.textContent = "V = " + Vvalue;

    contenitore.append(N);

    contenitore.append(V);

    //---------------------------------------


    let fattoriPrimi = [];
    let tempV = Vvalue;
    let i = 2;

    while (tempV > 1) {

        while (tempV % i == 0) {

            fattoriPrimi.push(i);

            tempV = tempV / i;
        }
        i++;
    }

    console.log(fattoriPrimi);


    for (let possibile = 2; possibile < Vvalue; possibile++) {
        let vaBene = true;

        for (let j = 0; j < fattoriPrimi.length; j++) {
            if (possibile % fattoriPrimi[j] == 0) {
                vaBene = false;
                break;
            }
        }

        if (vaBene) {
            Npriv = possibile;
            break; // appena trovato lo usiamo
        }
    }


    for (let i = 1; i < Vvalue; i++) {

        if ((Npriv * i) % Vvalue == 1) {
            Npub = i;
            break;
        }
    }


    let chiavePub = document.createElement("p");

    let chiavePriv = document.createElement("p");

    chiavePub.textContent = "Chiave pubblica (Npub,n) : (" + Npub + ", " + Nvalue + ")";

    chiavePriv.textContent = "Chiave privata (Npriv,n) : (" + Npriv + ", " + Nvalue + ")";


    contenitore.appendChild(chiavePub);

    contenitore.appendChild(chiavePriv);


});

let bottoneFirma = document.getElementById("bottoneFirma");

let valoreMessaggio;
let firmaDigitale;

bottoneFirma.addEventListener("click", () => {

    let scrivi = document.getElementById("scrivi");

    let ricevi = document.getElementById("ricevi");

    let contenitore = document.getElementById("contenitore2");

    let arrayMessaggio = [];

    valoreMessaggio = scrivi.value.trim();

    if (valoreMessaggio == "") {

        alert("Devi scrivere un messaggio!");

    } else {

        ricevi.value = scrivi.value;

        arrayMessaggio.push(scrivi.value);

        contenitore.classList.add("contorno");

        contenitore.innerHTML = "";

        let h1 = 2;
        let h2 = 1;
        let costante1 = 31;
        let costante2 = 156;
        let impronta;


        for (let j = 0; j < valoreMessaggio.length; j++) {
            let codiceCarattere = valoreMessaggio.charCodeAt(j);
            h1 = (h1 * costante1 * codiceCarattere) % 1000000;
            h2 = (h2 * costante2 * codiceCarattere) % 1000000;
        }

        impronta = (h1 ^ h2) % 10000;

        firmaDigitale = (impronta ** Npriv) % Nvalue;

        console.log(impronta);


        let messOriginale = document.createElement("p");
        messOriginale.style.whiteSpace = "pre-line";
        messOriginale.textContent =
            "messaggio originale: " + valoreMessaggio + "\n" +
            "impronta (hash): " + impronta + "\n" +
            "firma digitale (hash^Npriv mod n): " + firmaDigitale;

        contenitore.appendChild(messOriginale);


        let modFirma = document.getElementById("Firma");
        modFirma.type = "text";
        modFirma.value = firmaDigitale;

    }

})

let verificaFirma = document.getElementById("bottoneVerificaFirma");

verificaFirma.addEventListener("click", () => {

    let scrivi = document.getElementById("ricevi");
    let contenitore = document.getElementById("contenitore3");
    valoreMessaggio = scrivi.value.trim();


    let h1 = 2;
    let h2 = 1;
    let costante1 = 31;
    let costante2 = 156;


    for (let j = 0; j < valoreMessaggio.length; j++) {
        let codiceCarattere = valoreMessaggio.charCodeAt(j);
        h1 = (h1 * costante1 * codiceCarattere) % 1000000;
        h2 = (h2 * costante2 * codiceCarattere) % 1000000;
    }

    let impronta = (h1 ^ h2) % 10000;


    let BigN = BigInt(Nvalue);
    let BigNpub = BigInt(Npub);
    let BigFirma = BigInt(firmaDigitale);


    let mc = (BigFirma ** BigNpub) % BigN;


    contenitore.classList.add("contorno");
    contenitore.innerHTML = "";

    let VerificaFirma = document.createElement("p");
    VerificaFirma.style.whiteSpace = "pre-line";
    VerificaFirma.textContent =
        "hash ricalcolato : " + impronta + "\n" +
        "hash decrittato dalla firma: " + mc;

    let conferma = document.createElement("p");
    if (BigInt(impronta) === mc) {
        conferma.textContent = "✅ Firma valida: il messaggio è autentico e integro.";
    } else {
        conferma.textContent = "❌ Firma NON valida: messaggio o firma alterati.";
    }

    contenitore.appendChild(VerificaFirma);
    contenitore.appendChild(conferma);

})
