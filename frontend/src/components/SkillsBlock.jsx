function SkillsBlock({ title, skills}) {
    return(
        <section>
            <h2>{title}</h2>

            {skills.length === 0 ? (
                <p>Add your skills here.</p>
            ) : (
                <ul>
                    {skills.map((skill, index)=>(
                        <li key={index}>{skill}</li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default SkillsBlock