import dados from "../models/dados.js";
const { personagens } = dados;

const getAllPersonagens = (req,res) => {
    const resultado = personagens;

    res.status(200).json({
        total: personagens.length,
        personagens: resultado
    })
}

const getPersonagemById = (req,res) => {
    let id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id);

    res.status(200).json({
        sucess: true,
        personagem: personagem
    })
}

const createPersonagem = (req,res) => {
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque} = req.body

if (!nome || !tipo || !anoFabricacao || !cor || !quantidadeEstoque) {
   return res.status(400).json({
    sucess: false,
    message: "Nome, tipo, ano de fabricação, cor e quantidade de estoque são obrigatórios!!"
   });
}

const novoPersonagem = {
    id: personagens.length + 1,
    nome: nome,
    tipo: tipo,
    anoFabricacao: anoFabricacao,
    cor: cor,
    quantidadeEstoque: quantidadeEstoque
}

personagens.push(novoPersonagem);

res.status(201).json({
    sucess: true,
    message: "Personagem cadastrado com sucesso!",
    bruxo: novoPersonagem
})
}

const deletePersonagem = (req,res) => {
    let id = parseInt(req.params.id);

    const personagemParaRemover = personagens.find(p => p.id === id);

    if (!personagemParaRemover) {
        return res.status(404).json({
            sucess: false,
            message: `Esse personagem não existe, ${id}`
        })
    };
    const personagensFiltrados = personagens.filter(personagem => personagem.id != id);
    
    personagens.splice(0, personagens.length, ...personagensFiltrados)
    res.status(200).json({
        sucess: true,
        message: "O personagem foi removido com sucesso",
        personagemRemovido: personagemParaRemover
    })
}

const updatePersonagens = (req,res) => {
        const id = parseInt(req.params.id);
        const {nome, tipo, anoFabricacao, cor, quantidadeEstoque} = req.body

        const idParaEditar = id;

        if (isNaN (idParaEditar)) {
            return res.status(400).json({
                sucess: false,
                message: "O id deve ser um número válido"
            })
        }

    const personagensAtulizados = personagens.map(personagens => personagens.id === idParaEditar ? {
        ...personagens,
        ...(nome && { nome }),
        ...(tipo && { tipo }),
        ...(anoFabricacao && {anoFabricacao: parseInt(anoFabricacao)}),
        ...(cor && { cor }),
        ...(quantidadeEstoque && {quantidadeEstoque: parseInt(quantidadeEstoque)})
}: personagens)

personagens.splice(0, personagens.length, ...personagensAtulizados)

const personagemNovo = personagens.find(personagem => personagem.id === idParaEditar);

res.status(200).json({
    sucess: true,
    message: `Dados do personagem com ID ${idParaEditar} atualizados com sucesso!`,
    personagem: personagemNovo
})
}

export { getAllPersonagens, getPersonagemById, createPersonagem, deletePersonagem, updatePersonagens };