function tambahTugas() {
  let tugas = document.getElementById("tugas").value;
  let mapel = document.getElementById("mapel").value;

  if (tugas === "") {
    alert("Isi tugas dulu!");
    return;
  }

  let list = document.getElementById("list");

  let item = document.createElement("li");
  item.innerHTML = `
    <span>${tugas} (${mapel})</span>
    <div>
      <button onclick="selesaiTugas(this)">✔</button>
      <button onclick="hapusTugas(this)">✖</button>
    </div>
  `;

  list.appendChild(item);

  document.getElementById("tugas").value = "";
}

function selesaiTugas(btn) {
  let item = btn.parentElement.parentElement;
  item.classList.toggle("selesai");
}

function hapusTugas(btn) {
  let item = btn.parentElement.parentElement;
  item.remove();
}