function konversiSuhu() {
    let nilai = parseFloat(document.getElementById("nilai").value);
    let dari = document.getElementById("dari").value;
    let ke = document.getElementById("ke").value;
    let hasil = "";

    if (isNaN(nilai)) {
        hasil = "Masukkan angka suhu yang valid!";
    } else {
        if (dari === ke) {
            hasil = `${nilai} ${dari} = ${nilai} ${ke}`;
        } else {
            let celsius;

            // Ubah input ke Celsius terlebih dahulu
            if (dari === "C") {
                celsius = nilai;
            } else if (dari === "F") {
                celsius = (nilai - 32) * 5 / 9;
            } else if (dari === "R") {
                celsius = nilai * 5 / 4;
            }

            // Dari Celsius ke target
            let konversi;
            if (ke === "C") {
                konversi = celsius;
            } else if (ke === "F") {
                konversi = (celsius * 9 / 5) + 32;
            } else if (ke === "R") {
                konversi = celsius * 4 / 5;
            }

            hasil = `${nilai} ${dari} = ${konversi.toFixed(2)} ${ke}`;
        }
    }

    document.getElementById("hasil").innerText = hasil;
}
