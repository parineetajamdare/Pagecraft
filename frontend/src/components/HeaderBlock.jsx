function HeaderBlock(props){
    if(props.isPreview) {
        return(
            <header>
                <h1>{props.name}</h1>
                <h2>{props.title}</h2>
            </header>
        )
    }

    return (
        <header>
            <input
            value={props.name}
            onChange={(event)=> props.onChange(props.id,'name',event.target.value)}
            />
            <input
            value={props.title}
            onChange={(event)=> props.onChange(props.id,'title',event.target.value)}
            />
        </header>
    )
}

export default HeaderBlock