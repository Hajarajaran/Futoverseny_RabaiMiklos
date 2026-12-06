import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../src/style.css"

let futok = [];

const loadData = async () => {
    const valasz = await fetch("http://localhost:3000/futok", {
        method: "GET"
    });
    futok = await valasz.json();
}

const init = async () => {
    document.getElementById("felvetelButton").addEventListener("click", felvetel);
    await loadData();
    console.log(futok);
    kiiratas();
}

let felvetel = async (esemeny) => {
    esemeny.preventDefault();
    let futoNeve = document.getElementById("futoNeveInput").value;
    let idoeredmeny = parseFloat(document.getElementById("idoeredmenyInput").value);
    console.log(idoeredmeny)
    let teljesites = undefined;
    let versenyNeve = document.getElementById("versenyNeveInput").value;
    let helyezes = parseInt(document.getElementById("helyezesInput").value);
    if (document.getElementById("teljesitette").checked) {
        teljesites = true
    } else if (document.getElementById("nemTeljesitette").checked) {
        teljesites = false
    }
    if (futoNeve == "" || isNaN(idoeredmeny) || idoeredmeny <= 0 || versenyNeve == "" || isNaN(helyezes) || helyezes < 1 || teljesites == undefined) {
        alert("Hiányzó vagy helytelen adatok!")
        return
    }
    let ujFuto = {
        futoNeve: futoNeve,
        idoeredmeny: idoeredmeny,
        teljesites: teljesites,
        versenyNeve: versenyNeve,
        helyezes: helyezes
    }
    futok.push(ujFuto);
    const valasz = await fetch("http://localhost:3000/futok", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(ujFuto)
    });

    await loadData();
    kiiratas();
}

function kiiratas() {
    let rekordokStatElement = document.getElementById("rekordokStat")
    let osszesIdoStatElement = document.getElementById("osszesIdoStat")
    let atlagIdoStatElement = document.getElementById("atlagIdoStat")
    let teljesitesekStatElement = document.getElementById("teljesitesekStat")

    let osszesIdoStat = 0
    let atlagIdoStat = 0
    let teljesitesekStat = 0
    let tablazat = document.getElementById("kiiratasElement");
    tablazat.replaceChildren();
    futok.forEach(futo => {
        osszesIdoStat += futo.idoeredmeny
        if (futo.teljesites) {
            teljesitesekStat += 1
        }

        const row = document.createElement("tr");

        const col1 = document.createElement("td");
        col1.textContent = futo.futoNeve;

        const col2 = document.createElement("td");
        col2.textContent = futo.idoeredmeny;

        const col3 = document.createElement("td");
        col3.textContent = futo.teljesites ? "Igen" : "Nem";

        const col4 = document.createElement("td");
        col4.textContent = futo.versenyNeve;

        const col5 = document.createElement("td");
        col5.textContent = `${futo.helyezes}.`;

        col5.style.fontWeight = "bold"

        if (futo.helyezes > 0 && futo.helyezes < 4) {
            col5.style.backgroundColor = "#9effbb"
            col5.style.color = "#27402c"
        } else if (futo.helyezes > 3 && futo.helyezes < 11) {
            col5.style.backgroundColor = "#ffe89e"
            col5.style.color = "#403d27"
        } else {
            col5.style.backgroundColor = "#ff9e9e"
            col5.style.color = "#402727"
        }

        const col6 = document.createElement("td");
        const torlesGomb = document.createElement("button");

        torlesGomb.textContent = "✖"
        torlesGomb.classList.add("torlesGomb")
        torlesGomb.addEventListener("dblclick", async () => {
            const valasz = await fetch("http://localhost:3000/futok/" + futo.id, {
                method: "DELETE"
            });
            await loadData();
            kiiratas();
        })
        col6.appendChild(torlesGomb)


        row.appendChild(col1);
        row.appendChild(col2);
        row.appendChild(col3);
        row.appendChild(col4);
        row.appendChild(col5);
        row.appendChild(col6);

        tablazat.appendChild(row);
    });

    rekordokStatElement.textContent = futok.length
    osszesIdoStatElement.textContent = osszesIdoStat
    atlagIdoStat = Number((osszesIdoStat / futok.length).toFixed(2));
    if (!isNaN(atlagIdoStat)) {
        atlagIdoStatElement.textContent = atlagIdoStat
    } else {
        atlagIdoStatElement.textContent = 0
    }
    teljesitesekStatElement.textContent = teljesitesekStat
}

document.addEventListener("DOMContentLoaded", init)
