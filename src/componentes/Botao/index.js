import'./Botao.css'
//texto é uma propriedade do componente, de "filhos" que na parte de formulario tem uma tag botao que tudo dentro dela servo como filhos do proprio botao

 const Botao = (props) => {
    return (
        <button className='botao'>
            {props.children}
        </button>
    )
}

export default Botao