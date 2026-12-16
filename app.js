const tabela = document.querySelector('#tabelaP')
const textoTotalItens = document.querySelector('#qtdTotal')

textoTotalItens.textContent = DB.length

function drawItens(data) {
    DB.forEach(p => {
        const linha = document.createElement("tr")
        linha.innerHTML = `
            <td>${p.c}</td>
            <td>${p.p}</td>
            <td><input
              type="number"
              placeholder="sistema"
	      class='syInput'></td>
            <td><input
              type="number"
              placeholder="fisico"
	      class='fsInput'></td>
            <td><span class="diferenca">0</span></td>
            <td><span class="status">-</span></td>
        `
        tabela.appendChild(linha)

	const fsinput = linha.querySelector('.fsInput');
	const syinput = linha.querySelector('.syInput');
        const dif = linha.querySelector('.diferenca');
        const stt = linha.querySelector('.status');

       function tiraDiferenca() {
            const res = Number(fsinput.value) - Number(syinput.value);
            dif.textContent = res;
            if(res === 0) { stt.textContent = 'Ok' }
            if(res < 0) { stt.textContent = 'falta' }
            if(res > 0) { stt.textContent = 'Sobra' }
        }

	fsinput.addEventListener('input', tiraDiferenca);
	syinput.addEventListener('input', tiraDiferenca);
    });
}


function main() {
    drawItens(DB)
}

main()