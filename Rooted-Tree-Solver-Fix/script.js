// ==========================
// TAMPILKAN MATERI
// ==========================

function showMateri(){

    document.getElementById("materiBox").classList.remove("hidden");
    document.getElementById("kalkulatorBox").classList.add("hidden");
    document.getElementById("hasil").style.display = "none";
}

// ==========================
// TAMPILKAN KALKULATOR
// ==========================

function showKalkulator(){

    document.getElementById("kalkulatorBox").classList.remove("hidden");
    document.getElementById("materiBox").classList.add("hidden");
}

// ==========================
// HITUNG SOAL
// ==========================

function hitungSoal(){

    let jenis = document.getElementById("jenisSoal").value;
    let angka = parseInt(document.getElementById("inputAngka").value);

    if(isNaN(angka)){
        alert("Masukkan angka terlebih dahulu!");
        return;
    }

    let hasilText = "";
    let manualText = "";

    if(jenis == "sisi"){

        let sisi = angka - 1;

        hasilText =
        "Jumlah Simpul = " + angka +
        "<br><br>" +
        "Jumlah Sisi = " + sisi;

        manualText =
        "Rumus e = n - 1<br><br>" +
        angka + " - 1 = " + sisi;
    }

    else if(jenis == "tinggi"){

        hasilText = "Tinggi Pohon = " + angka;

        manualText = "Tinggi pohon = level maksimum = " + angka;
    }

    else if(jenis == "derajat"){

        hasilText = "Derajat Simpul = " + angka;

        manualText = "Derajat = jumlah child = " + angka;
    }

    else if(jenis == "level"){

        hasilText = "Level Pohon = " + angka;

        manualText = "Root level = 0, level dipilih = " + angka;
    }

    document.getElementById("hasil").style.display = "block";
    document.getElementById("output").innerHTML = hasilText;
    document.getElementById("manualText").innerHTML = manualText;

    buatVisualisasi(jenis, angka);
}

// ==========================
// VISUALISASI POHON (SVG)
// ==========================

function buatVisualisasi(jenis, angka){

    const area = document.getElementById("treeVisualization");
    const huruf = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let nodes = [];
    let edges = [];

    // =========================
    // BUILD TREE
    // =========================

    if(jenis === "sisi"){

        let total = angka;
        let index = 0;
        let level = 0;

        while(total > 0){

            let maxNode = Math.pow(2, level);
            let count = Math.min(maxNode, total);

            for(let i=0;i<count;i++){

                nodes.push({
                    id: index,
                    label: huruf[index % 26],
                    level: level
                });

                if(level > 0){
                    edges.push({
                        from: Math.floor((index - 1) / 2),
                        to: index
                    });
                }

                index++;
            }

            total -= count;
            level++;
        }
    }

    else if(jenis === "derajat"){

        nodes.push({id:0,label:"A",level:0});

        for(let i=1;i<=angka;i++){
            nodes.push({
                id:i,
                label:huruf[i % 26],
                level:1
            });

            edges.push({from:0,to:i});
        }
    }

    else if(jenis === "tinggi"){

        for(let i=0;i<=angka;i++){

            nodes.push({
                id:i,
                label:huruf[i % 26],
                level:i
            });

            if(i>0){
                edges.push({from:i-1,to:i});
            }
        }
    }

    else if(jenis === "level"){

        let index = 0;

        for(let l=0;l<=angka;l++){

            let count = Math.pow(2,l);

            for(let i=0;i<count;i++){

                nodes.push({
                    id:index,
                    label:huruf[index % 26],
                    level:l
                });

                if(index>0){
                    edges.push({
                        from:Math.floor((index-1)/2),
                        to:index
                    });
                }

                index++;
            }
        }
    }

    // =========================
// POSITION
// =========================

const levelMap = {};

nodes.forEach(n => {
    if (!levelMap[n.level]) {
        levelMap[n.level] = [];
    }
    levelMap[n.level].push(n);
});

const width = 1000;
const height = 600;
const levelGap = 120;

let svg = `<svg class="svgTree" viewBox="0 0 ${width} ${height}">`;

// =========================
// HITUNG POSISI NODE
// =========================

const positions = {};

nodes.forEach(n => {

    const nodesInLevel = levelMap[n.level];

    const indexInLevel = nodesInLevel.findIndex(x => x.id === n.id);

    const x = (1000 / (nodesInLevel.length + 1)) * (indexInLevel + 1);
    const y = n.level * 120 + 60;

    positions[n.id] = { x, y };
});

// Atur posisi child berdasarkan parent
nodes.forEach(n => {

    const parentPos = positions[n.id];

    const children =
        edges.filter(e => e.from === n.id);

    if(children.length === 1){

        positions[children[0].to] = {
            x: parentPos.x - 120,
            y: parentPos.y + levelGap
        };
    }

    else if(children.length === 2){

        positions[children[0].to] = {
            x: parentPos.x - 120,
            y: parentPos.y + levelGap
        };

        positions[children[1].to] = {
            x: parentPos.x + 120,
            y: parentPos.y + levelGap
        };
    }
});
// =========================
// EDGES
// =========================

edges.forEach(e => {

    const fromPos = positions[e.from];
    const toPos = positions[e.to];

    svg += `
        <line
            x1="${fromPos.x}"
            y1="${fromPos.y}"
            x2="${toPos.x}"
            y2="${toPos.y}"
            stroke="#444"
            stroke-width="3"
        />
    `;
});

// =========================
// NODES
// =========================

nodes.forEach(n => {

    const pos = positions[n.id];

    svg += `
        <circle
            cx="${pos.x}"
            cy="${pos.y}"
            r="25"
            fill="#4caf50"
            stroke="white"
            stroke-width="4"
        />

        <text
            x="${pos.x}"
            y="${pos.y}"
            text-anchor="middle"
            dominant-baseline="middle"
            fill="white"
            font-size="16"
            font-weight="bold">
            ${n.label}
        </text>
    `;
});

svg += `</svg>`;

area.innerHTML = svg;
}

// ==========================
// POPUP
// ==========================

function openPopup(){
    document.getElementById("popup").style.display = "block";
}

function closePopup(){
    document.getElementById("popup").style.display = "none";
}