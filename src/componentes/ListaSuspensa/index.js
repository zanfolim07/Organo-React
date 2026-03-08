import './ListaSuspensa.css'
// map é uma função de array que percorre todos os itens do array e retorna algo novo baseado em cada um dos itens
//props é um objeto que guarda todas as propriedades que são passadas para o componente
const ListaSuspensa = (props) => { 
    return (
        <div className="lista-suspensa">
            <label>{props.label}</label>
            <select onChange={evento => props.aoAlterado(evento.target.value)} required={props.required} value={props.valor}>
                <option value=""></option>
                {props.itens.map(item => {
                    return<option key={item}>{item}</option>
                })}
            </select>
        </div>
    )
}

export default ListaSuspensa