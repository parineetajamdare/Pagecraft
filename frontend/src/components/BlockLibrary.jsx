import DraggableBlock from './DraggableBlock'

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
                <DraggableBlock
                key={type}
                type={type}
                onAddBlock={onAddBlock}/>
            ))}
        </section>
    )
}

export default BlockLibrary