function ContactBlock(props) {
    return(
        <section>
            <h2>{props.title}</h2>

          <input
            type="email"
            value={props.email}
            placeholder="Enter your email"
            onChange={(event)=> props.onChange(props.id,'email',event.target.value)      
          }
          />
        </section>
    )
}

export default ContactBlock