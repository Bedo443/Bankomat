const min = 5000;
const max = 15000;
let saldo = Math.floor(Math.random() * (max - min + 1)) + min;
let historia = [];

function Saldo(){
    document.getElementById("saldo").innerHTML = "Twoje saldo: "+saldo;
}

window.onload = Saldo;

function Wyplac(){
    const ile = '<input type="text" id="ilewyplacic" placeholder="Ile chcesz wypłacić?">';
    const przycisk = '<button id="wyplata_2" onclick="Ojejmij()">Wypłać</button>';
    
    document.getElementById("operacje").innerHTML = '<p id="text_wyplata">Ile chcesz wypłacić?</p>'+ile+przycisk;
}

function Ojejmij(){
    const kwota = Number(document.getElementById("ilewyplacic").value);

    if (isNaN(kwota) || kwota <= 0) {
        alert("Podaj poprawną kwotę!");
        return;
    }

    if (kwota > saldo) {
        alert("Niewystarczające środki!");
        return;
    }

    saldo = saldo - kwota;

    historia.unshift({typ: "wyplata", kwota: kwota});
    if (historia.length > 10) {
        historia.pop();
    }
    

    Waiting();
}

function Wplac(){
    const ile = '<input type="text" id="ilewyplacic" placeholder="Ile chcesz wpłacić?">';
    const przycisk = '<button id="wplata_2" onclick="Dodaj()">Wpłać</button>';
    
    document.getElementById("operacje").innerHTML = '<p id="text_wyplata">Ile chcesz wpłacić?</p>'+ile+przycisk;
}
function Dodaj(){
    const kwota = Number(document.getElementById("ilewyplacic").value);

    saldo = saldo + kwota;

    historia.unshift({typ: "wplata", kwota: kwota});
    if (historia.length > 10) {
        historia.pop();
    }
    

    Waiting();
}

function Waiting(){
    document.getElementById("operacje").innerHTML = '<p id="waiting">Waiting</p>';
    setTimeout("Waiting1()",1000)

}
function Waiting1(){
    document.getElementById("operacje").innerHTML = '<p id="waiting">Waiting.</p>';
    setTimeout("Waiting2()",1000)
}
function Waiting2(){
    document.getElementById("operacje").innerHTML = '<p id="waiting">Waiting..</p>';
    setTimeout("Waiting3()",1000)
}
function Waiting3(){
    document.getElementById("operacje").innerHTML = '<p id="waiting">Waiting...</p>';
    setTimeout("Ekran_koncowy()", 1000)
}
function Ekran_koncowy(){
    let przycisk = '<button id="powrot" onclick="Glowna()">Porwót do strony głównnej</button>';


    document.getElementById("operacje").innerHTML = '<p id="wykonana">Operacja zakończona</p>'+przycisk;
    
    
    document.getElementById("saldo").innerHTML = "Twoje saldo: "+saldo;
    AktualizujHistorie();
}
function Glowna(){
    document.getElementById("operacje").innerHTML = '<button id="wyplac" onclick="Wyplac()">Wypłać</button>'+' '+'<button id="wplac" onclick="Wplac()">Wpłać</button>';
}

function AktualizujHistorie(){
    let html = '';
    
    if (historia.length === 0) {
        html += '<p style="color: #888; font-size: 14px;">Brak transakcji</p>';
    } else {
        for (let i = 0; i < historia.length; i++) {
            let transakcja = historia[i];
            let kolor = transakcja.typ === "wplata" ? "green" : "red";
            let znak = transakcja.typ === "wplata" ? "+" : "-";
            
            html += `<p style="color: ${kolor}; margin: 5px 0;">
                        ${znak}${transakcja.kwota} zł
                     </p>`;
        }
    }
    
    let sekcjaHistorii = document.getElementById("historia");
    
    sekcjaHistorii.innerHTML = '<p>Historia: </p>' + html;
}