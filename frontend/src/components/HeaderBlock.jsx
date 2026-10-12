function HeaderBlock(props){
    return(
        <header>
            <h1>{props.name}</h1>
            <p>{props.title}</p>
        </header>
    )
}

export default HeaderBlock