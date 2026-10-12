function ContactBlock({title,email}) {
    return(
        <section>
            <h2>{title}</h2>

            {email ? (
                <p>Email: {email}</p>
            ) : (
                <p>Add your email here.</p>
            )}
        </section>
    )
}

export default ContactBlock