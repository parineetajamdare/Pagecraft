function ExperienceBlock({title, experiences}) {
    return(
        <section>
            <h2>{title}</h2>

            {experiences.length === 0? (
                <p>Add your experience here.</p>
            ) : (
                <ul>
                    {experiences.map(
                        (experience, index)=> (
                            <li key={index}>{experience}</li>
                        )
                    )}
                </ul>
            )}
        </section>
    )
}

export default ExperienceBlock