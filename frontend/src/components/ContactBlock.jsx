
function ContactBlock(props) {
    if (props.isPreview) {
        return (
            <section>
                <h2>{props.title}</h2>

                {props.email && (
                    <p>
                        Email: <a href={`mailto:${props.email}`}>
                            {props.email}
                        </a>
                    </p>
                )}
            </section>
        )
    }

    return (
        <section>
            <h2>{props.title}</h2>

            <input
                type="email"
                value={props.email}
                placeholder="Enter your email"
                onChange={(event) =>
                    props.onChange(props.id, 'email', event.target.value)
                }
            />
        </section>
    )
}

export default ContactBlock

