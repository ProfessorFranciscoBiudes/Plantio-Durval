const form = document.getElementById('planta-form');
const galeria = document.getElementById('galeria-plantas');

// Carrega plantas salvas ao abrir a página
let plantas = JSON.parse(localStorage.getItem('herbario_agro')) || [];

function renderizarPlantas() {
    galeria.innerHTML = '';

    plantas.forEach((planta, index) => {
        const card = document.createElement('div');
        card.className = 'planta-card';
        card.innerHTML = `
            <img src="${planta.foto}" alt="${planta.nome}">
            <div class="planta-info">
                <h3>${planta.nome}</h3>
                <p class="cientifico">${planta.cientifico || 'Nome científico não informado'}</p>
                <p>${planta.caracteristicas}</p>
                <div class="meta">
                    Resp.: ${planta.aluno} | Plantio: ${planta.data}
                </div>
                <button class="btn-excluir" onclick="removerPlanta(${index})">Remover</button>
            </div>
        `;
        galeria.appendChild(card);
    });
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const fileInput = document.getElementById('foto');
    const reader = new FileReader();

    reader.onload = function(event) {
        const novaPlanta = {
            nome: document.getElementById('nome').value,
            cientifico: document.getElementById('cientifico').value,
            aluno: document.getElementById('aluno').value,
            data: document.getElementById('data').value.split('-').reverse().join('/'),
            caracteristicas: document.getElementById('caracteristicas').value,
            foto: event.target.result // Imagem convertida em Base64
        };

        plantas.unshift(novaPlanta);
        localStorage.setItem('herbario_agro', JSON.stringify(plantas));
        renderizarPlantas();
        form.reset();
    };

    if (fileInput.files[0]) {
        reader.readAsDataURL(fileInput.files[0]);
    }
});

function removerPlanta(index) {
    plantas.splice(index, 1);
    localStorage.setItem('herbario_agro', JSON.stringify(plantas));
    renderizarPlantas();
}

// Inicializa a tela
renderizarPlantas();