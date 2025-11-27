function buscar() {
    const id = document.getElementById("idChar").value;

    fetch("https://api.disneyapi.dev/character/" + id)
        .then(r => r.json())
        .then(d => {
            const res = document.getElementById("res");

            if (!d.data) {
                res.innerHTML = "Personagem não encontrado.";
                return;
            }

            res.innerHTML = `
                <h3>${d.data.name}</h3>
                <img src="${d.data.imageUrl}" width="200">
            `;
        })
        .catch(() => {
            document.getElementById("res").innerHTML = "Personagem não encontrado.";
        });
}  