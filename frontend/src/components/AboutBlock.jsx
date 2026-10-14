function AboutBlock(props){
    return(
        <section>
            <h2>About me</h2>
            <textarea
                value={props.text}
                onChange={(event)=> props.onChange(props.id, 'text', event.target.value)}/>
        </section>
    )
}

export default AboutBlock