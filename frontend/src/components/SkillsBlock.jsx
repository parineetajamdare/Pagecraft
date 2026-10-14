function SkillsBlock(props) {
    return(
        <section>
            <input
                value={props.title}
                onChange={(event)=> props.onChange(props.id,'title',event.target.value)}
            />

            {props.skills.length === 0 ? (
                <p>Add your skills here.</p>
            ) : (
                <ul>
                    {props.skills.map((skill, index)=>(
                        <li key={index}>
                            <input
                                value={skill}
                                placeholder="Enter skill"
                                onChange={(event)=>{
                                    let updatedSkills = props.skills.map((item, itemIndex)=>
                                    itemIndex === index? event.target.value : item
                                )
                                props.onChange(props.id,'skills',updatedSkills)
                                }}
                            />
                        </li>
                    ))}
                </ul>
            )}

            <button
                onClick={()=>{
                    let updatedSkills = [...props.skills,'']
                    props.onChange(props.id,'skills',updatedSkills)
                }}>
                    Add skill
            </button>
        </section>
    )
}

export default SkillsBlock