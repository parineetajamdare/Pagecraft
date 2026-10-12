function BlockLibrary({onAddBlock}) {
    let blockTypes = [
        `Header`,
        `About`,
        `Projects`,
        `Skills`,
        `Experience`,
        `Contact`
    ]

    return(
        <section>
            <h2>Block Library</h2>

            {blockTypes.map((type) => (
                <button key={type} onClick={()=> onAddBlock(type)}>
                    {type}
                </button>
            ))}
        </section>
    )
}

export default BlockLibrary