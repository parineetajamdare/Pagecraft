function HeaderBlock(props){
    return(
        <header>
            <input
                value={props.name}
                onChange={(event)=> props.onChange(props.id, 'name', event.target.value)}/>
            <input
                value={props.title}
                onChange={(event)=> props.onChange(props.id, 'title', event.target.value)}/>
        </header>
    )
}

export default HeaderBlock