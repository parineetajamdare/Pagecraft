function AboutBlock(props) {
    if (props.isPreview) {
        return (
            <section>
                <h2>About Me</h2>
                <p>{props.text}</p>
            </section>
        )
    }

    return (
        <section>
            <h2>About Me</h2>
            <textarea
                value={props.text}
                onChange={(event) => props.onChange(props.id, 'text', event.target.value)}
            />
        </section>
    )
}

export default AboutBlock