function ExperienceBlock(props) {
    return(
        <section>
            <h2>{props.title}</h2>

            {props.experiences.length === 0? (
                <p>Add your experience here.</p>
            ) : (
                <ul>
                    {props.experiences.map(
                        (experience, index)=> (
                            <li key={index}>
                                <input
                                    value={experience}
                                    placeholder={`Experience ${index + 1}`}
                                    onChange={(event)=>{
                                        let updatedExp = props.experiences.map(
                                            (item,itemIndex)=>
                                                itemIndex===index ? event.target.value : item
                                        )

                                        props.onChange(props.id,'experiences', updatedExp)
                                    }}
                                />
                            </li>
                        )
                    )}
                </ul>
            )}

            <button
                onClick={()=>{
                    let updatedExp = [...props.experiences,'']
                    props.onChange(props.id,'experiences',updatedExp)
                }}>
                    Add experience
            </button>
        </section>
    )
}

export default ExperienceBlock